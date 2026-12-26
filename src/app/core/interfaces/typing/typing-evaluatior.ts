/**
 * Framework-independent evaluation core shared by Korean typing modes.
 *
 * Important boundary:
 * - KeySequenceEvaluator evaluates physical key sequences (existing P2 model).
 * - TextTypingEvaluator evaluates the resulting Unicode text (OS IME / Web IME).
 *
 * The input engines remain independent. Only their evaluation snapshots share
 * the TypingMetrics contract.
 */

export type TypingEvaluationMode = 'key-sequence' | 'text';
export type Clock = () => number;
export type NativeImeSnapshotHandler = (
  snapshot: TextEvaluationSnapshot,
) => void;

export interface TypingMetrics {
  readonly mode: TypingEvaluationMode;
  readonly targetLength: number;
  readonly inputLength: number;
  /** Number of accepted/correct units, measured in keys or Unicode code points. */
  readonly correctCount: number;
  /** Number of errors: wrong key attempts or text edit distance. */
  readonly errorCount: number;
  readonly progress: number;
  readonly accuracy: number;
  /** Correct units per minute. For Korean text this is characters per minute. */
  readonly cpm: number;
  readonly elapsedMs: number;
  readonly completed: boolean;
  readonly isComposing: boolean;
}

export interface TextEvaluationSnapshot extends TypingMetrics {
  readonly mode: 'text';
  readonly value: string;
  readonly expected: string;
  readonly editDistance: number;
  readonly correctPrefixLength: number;
}

export interface KeySequenceSnapshot extends TypingMetrics {
  readonly mode: 'key-sequence';
  readonly position: number;
  readonly expectedKey: string | null;
  readonly lastKey: string | null;
  readonly lastKeyCorrect: boolean | null;
  readonly hits: number;
  readonly misses: number;
}

/**
 * Narrow port: keeps the browser adapter independent from Angular.
 * TypingEvaluationService satisfies this interface.
 */
export interface TextEvaluationPort {
  updateText(
    completeValue: string,
    isComposing?: boolean,
  ): TextEvaluationSnapshot;
}

/** The subset of a native input/textarea required by this adapter. */
export interface NativeTextControl extends EventTarget {
  value: string;
}

const defaultClock: Clock = () => Date.now();
const round = (value: number): number => Math.round(value);
const clampPercent = (value: number): number => Math.max(0, Math.min(100, round(value)));
const codePoints = (value: string): string[] => [...value.normalize('NFC')];

/** Levenshtein distance over Unicode code points, not UTF-16 code units. */
export function unicodeEditDistance(left: string, right: string): number {
  const a = codePoints(left);
  const b = codePoints(right);
  if (a.length === 0) return b.length;
  if (b.length === 0) return a.length;

  // Keep only two rows: O(min(n,m)) memory.
  const rows = a.length < b.length ? a : b;
  const cols = a.length < b.length ? b : a;
  let previous = Array.from({ length: rows.length + 1 }, (_, i) => i);
  let current = new Array<number>(rows.length + 1);

  for (let j = 1; j <= cols.length; j++) {
    current[0] = j;
    for (let i = 1; i <= rows.length; i++) {
      const substitution = previous[i - 1] + (rows[i - 1] === cols[j - 1] ? 0 : 1);
      current[i] = Math.min(
        previous[i] + 1,
        current[i - 1] + 1,
        substitution,
      );
    }
    [previous, current] = [current, previous];
  }
  return previous[rows.length];
}

function commonMetrics(
  mode: TypingEvaluationMode,
  targetLength: number,
  inputLength: number,
  correctCount: number,
  errorCount: number,
  elapsedMs: number,
  completed: boolean,
  isComposing = false,
): TypingMetrics {
  const denominator = mode === 'key-sequence'
    ? correctCount + errorCount
    : Math.max(targetLength, inputLength);
  const accuracy = denominator === 0
    ? 100
    : clampPercent((correctCount / denominator) * 100);
  const cpm = elapsedMs > 0
    ? round((correctCount * 60_000) / elapsedMs)
    : 0;

  return {
    mode,
    targetLength,
    inputLength,
    correctCount,
    errorCount,
    progress: targetLength === 0
      ? 100
      : clampPercent((Math.min(correctCount, targetLength) / targetLength) * 100),
    accuracy,
    cpm,
    elapsedMs,
    completed,
    isComposing,
  };
}

/**
 * Evaluates a user's final/current text. Suitable for OS IME and Web IME output.
 * The caller should pass the textarea's complete value, not just the latest
 * input event's data, so edits and Backspace are evaluated correctly.
 */
export class TextTypingEvaluator {
  private value = '';
  private startedAt: number | null = null;
  private composing = false;

  constructor(
    private readonly expected: string,
    private readonly clock: Clock = defaultClock,
  ) { }

  update(value: string, isComposing = false, at = this.clock()): TextEvaluationSnapshot {
    this.value = value.normalize('NFC');
    this.composing = isComposing;
    if (this.startedAt === null && this.value.length > 0) this.startedAt = at;
    return this.snapshot(at);
  }

  snapshot(at = this.clock()): TextEvaluationSnapshot {
    const expected = this.expected.normalize('NFC');
    const actual = this.value;
    const targetChars = codePoints(expected);
    const inputChars = codePoints(actual);
    const editDistance = unicodeEditDistance(expected, actual);
    const correctCount = Math.max(0, Math.max(targetChars.length, inputChars.length) - editDistance);
    let correctPrefixLength = 0;
    while (
      correctPrefixLength < targetChars.length &&
      correctPrefixLength < inputChars.length &&
      targetChars[correctPrefixLength] === inputChars[correctPrefixLength]
    ) correctPrefixLength++;

    const elapsedMs = this.startedAt === null ? 0 : Math.max(0, at - this.startedAt);
    const metrics = commonMetrics(
      'text', targetChars.length, inputChars.length, correctCount,
      editDistance, elapsedMs, actual === expected && !this.composing, this.composing,
    );

    return {
      ...metrics,
      mode: 'text',
      value: actual,
      expected,
      editDistance,
      correctPrefixLength,
    };
  }

  reset(): TextEvaluationSnapshot {
    this.value = '';
    this.startedAt = null;
    this.composing = false;
    return this.snapshot();
  }
}

/**
 * Evaluates physical key sequences, matching the existing P2 trainer's model.
 * A wrong key increments misses but does not advance the expected position.
 */
export class KeySequenceEvaluator {
  private position = 0;
  private hits = 0;
  private misses = 0;
  private startedAt: number | null = null;
  private lastKey: string | null = null;
  private lastKeyCorrect: boolean | null = null;

  constructor(
    private readonly expectedKeys: string,
    private readonly clock: Clock = defaultClock,
  ) { }

  input(key: string, at = this.clock()): KeySequenceSnapshot {
    if ([...key].length !== 1 || this.position >= this.expectedKeys.length) {
      return this.snapshot(at);
    }
    if (this.startedAt === null) this.startedAt = at;

    this.lastKey = key;
    const expected = this.expectedKeys[this.position];
    this.lastKeyCorrect = key === expected;
    if (this.lastKeyCorrect) {
      this.hits++;
      this.position++;
    } else {
      this.misses++;
    }
    return this.snapshot(at);
  }

  snapshot(at = this.clock()): KeySequenceSnapshot {
    const elapsedMs = this.startedAt === null ? 0 : Math.max(0, at - this.startedAt);
    const metrics = commonMetrics(
      'key-sequence', this.expectedKeys.length, this.position,
      this.hits, this.misses, elapsedMs,
      this.position === this.expectedKeys.length,
    );
    return {
      ...metrics,
      mode: 'key-sequence',
      position: this.position,
      expectedKey: this.expectedKeys[this.position] ?? null,
      lastKey: this.lastKey,
      lastKeyCorrect: this.lastKeyCorrect,
      hits: this.hits,
      misses: this.misses,
    };
  }

  reset(): KeySequenceSnapshot {
    this.position = 0;
    this.hits = 0;
    this.misses = 0;
    this.startedAt = null;
    this.lastKey = null;
    this.lastKeyCorrect = null;
    return this.snapshot();
  }
}

/**
 * Reads completed/current text from a browser input controlled by the OS IME.
 *
 * - Never interprets physical keys or Korean jamo itself.
 * - Always submits the whole control value, so deletion, paste, undo and
 *   cursor edits are represented.
 * - Keeps evaluation in composing state between compositionstart/end.
 */
export class NativeImeAdapter {
  private control: NativeTextControl | null = null;
  private composing = false;

  private readonly handleCompositionStart = (): void => {
    this.composing = true;
    this.publish(true);
  };

  private readonly handleCompositionEnd = (): void => {
    this.composing = false;
    this.publish(false);
  };

  private readonly handleInput = (event: Event): void => {
    const inputEvent = event as InputEvent;
    this.publish(this.composing || inputEvent.isComposing === true);
  };

  private readonly handleBlur = (): void => {
    // Browsers normally commit an active composition before blur. Treat the
    // current control value as committed so a session cannot remain stuck.
    if (this.composing) {
      this.composing = false;
      this.publish(false);
    }
  };

  constructor(
    private readonly evaluation: TextEvaluationPort,
    private readonly onSnapshot?: NativeImeSnapshotHandler,
  ) { }

  /** Attach to one input/textarea. Re-attaching first detaches the old one. */
  attach(control: NativeTextControl): void {
    if (this.control === control) return;
    this.detach();

    this.control = control;
    this.composing = false;

    control.addEventListener('compositionstart', this.handleCompositionStart);
    control.addEventListener('compositionend', this.handleCompositionEnd);
    control.addEventListener('input', this.handleInput);
    control.addEventListener('blur', this.handleBlur);
    // Session initialization belongs to the caller.
    // Do not publish before startTextSession().
    // Synchronize initial content (normally empty at the start of practice).
    // this.publish(false);
  }

  /** Remove listeners and release the DOM reference. */
  detach(): void {
    if (!this.control) return;

    this.control.removeEventListener('compositionstart', this.handleCompositionStart);
    this.control.removeEventListener('compositionend', this.handleCompositionEnd);
    this.control.removeEventListener('input', this.handleInput);
    this.control.removeEventListener('blur', this.handleBlur);

    this.control = null;
    this.composing = false;
  }

  get isComposing(): boolean {
    return this.composing;
  }

  private publish(isComposing: boolean): void {
    if (!this.control) return;
    const snapshot = this.evaluation.updateText(
      this.control.value,
      isComposing,
    );
    this.onSnapshot?.(snapshot);
  }
}
