"use strict";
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
Object.defineProperty(exports, "__esModule", { value: true });
exports.NativeImeAdapter = exports.KeySequenceEvaluator = exports.TextTypingEvaluator = void 0;
exports.unicodeEditDistance = unicodeEditDistance;
const defaultClock = () => Date.now();
const round = (value) => Math.round(value);
const clampPercent = (value) => Math.max(0, Math.min(100, round(value)));
const codePoints = (value) => [...value.normalize('NFC')];
/** Levenshtein distance over Unicode code points, not UTF-16 code units. */
function unicodeEditDistance(left, right) {
    const a = codePoints(left);
    const b = codePoints(right);
    if (a.length === 0)
        return b.length;
    if (b.length === 0)
        return a.length;
    // Keep only two rows: O(min(n,m)) memory.
    const rows = a.length < b.length ? a : b;
    const cols = a.length < b.length ? b : a;
    let previous = Array.from({ length: rows.length + 1 }, (_, i) => i);
    let current = new Array(rows.length + 1);
    for (let j = 1; j <= cols.length; j++) {
        current[0] = j;
        for (let i = 1; i <= rows.length; i++) {
            const substitution = previous[i - 1] + (rows[i - 1] === cols[j - 1] ? 0 : 1);
            current[i] = Math.min(previous[i] + 1, current[i - 1] + 1, substitution);
        }
        [previous, current] = [current, previous];
    }
    return previous[rows.length];
}
function commonMetrics(mode, targetLength, inputLength, correctCount, errorCount, elapsedMs, completed, isComposing = false) {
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
class TextTypingEvaluator {
    expected;
    clock;
    value = '';
    startedAt = null;
    composing = false;
    constructor(expected, clock = defaultClock) {
        this.expected = expected;
        this.clock = clock;
    }
    update(value, isComposing = false, at = this.clock()) {
        this.value = value.normalize('NFC');
        this.composing = isComposing;
        if (this.startedAt === null && this.value.length > 0)
            this.startedAt = at;
        return this.snapshot(at);
    }
    snapshot(at = this.clock()) {
        const expected = this.expected.normalize('NFC');
        const actual = this.value;
        const targetChars = codePoints(expected);
        const inputChars = codePoints(actual);
        const editDistance = unicodeEditDistance(expected, actual);
        const correctCount = Math.max(0, Math.max(targetChars.length, inputChars.length) - editDistance);
        let correctPrefixLength = 0;
        while (correctPrefixLength < targetChars.length &&
            correctPrefixLength < inputChars.length &&
            targetChars[correctPrefixLength] === inputChars[correctPrefixLength])
            correctPrefixLength++;
        const elapsedMs = this.startedAt === null ? 0 : Math.max(0, at - this.startedAt);
        const metrics = commonMetrics('text', targetChars.length, inputChars.length, correctCount, editDistance, elapsedMs, actual === expected && !this.composing, this.composing);
        return {
            ...metrics,
            mode: 'text',
            value: actual,
            expected,
            editDistance,
            correctPrefixLength,
        };
    }
    reset() {
        this.value = '';
        this.startedAt = null;
        this.composing = false;
        return this.snapshot();
    }
}
exports.TextTypingEvaluator = TextTypingEvaluator;
/**
 * Evaluates physical key sequences, matching the existing P2 trainer's model.
 * A wrong key increments misses but does not advance the expected position.
 */
class KeySequenceEvaluator {
    expectedKeys;
    clock;
    position = 0;
    hits = 0;
    misses = 0;
    startedAt = null;
    lastKey = null;
    lastKeyCorrect = null;
    constructor(expectedKeys, clock = defaultClock) {
        this.expectedKeys = expectedKeys;
        this.clock = clock;
    }
    input(key, at = this.clock()) {
        if ([...key].length !== 1 || this.position >= this.expectedKeys.length) {
            return this.snapshot(at);
        }
        if (this.startedAt === null)
            this.startedAt = at;
        this.lastKey = key;
        const expected = this.expectedKeys[this.position];
        this.lastKeyCorrect = key === expected;
        if (this.lastKeyCorrect) {
            this.hits++;
            this.position++;
        }
        else {
            this.misses++;
        }
        return this.snapshot(at);
    }
    snapshot(at = this.clock()) {
        const elapsedMs = this.startedAt === null ? 0 : Math.max(0, at - this.startedAt);
        const metrics = commonMetrics('key-sequence', this.expectedKeys.length, this.position, this.hits, this.misses, elapsedMs, this.position === this.expectedKeys.length);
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
    reset() {
        this.position = 0;
        this.hits = 0;
        this.misses = 0;
        this.startedAt = null;
        this.lastKey = null;
        this.lastKeyCorrect = null;
        return this.snapshot();
    }
}
exports.KeySequenceEvaluator = KeySequenceEvaluator;
/**
 * Reads completed/current text from a browser input controlled by the OS IME.
 *
 * - Never interprets physical keys or Korean jamo itself.
 * - Always submits the whole control value, so deletion, paste, undo and
 *   cursor edits are represented.
 * - Keeps evaluation in composing state between compositionstart/end.
 */
class NativeImeAdapter {
    evaluation;
    onSnapshot;
    control = null;
    composing = false;
    handleCompositionStart = () => {
        this.composing = true;
        this.publish(true);
    };
    handleCompositionEnd = () => {
        this.composing = false;
        this.publish(false);
    };
    handleInput = (event) => {
        const inputEvent = event;
        this.publish(this.composing || inputEvent.isComposing === true);
    };
    handleBlur = () => {
        // Browsers normally commit an active composition before blur. Treat the
        // current control value as committed so a session cannot remain stuck.
        if (this.composing) {
            this.composing = false;
            this.publish(false);
        }
    };
    constructor(evaluation, onSnapshot) {
        this.evaluation = evaluation;
        this.onSnapshot = onSnapshot;
    }
    /** Attach to one input/textarea. Re-attaching first detaches the old one. */
    attach(control) {
        if (this.control === control)
            return;
        this.detach();
        this.control = control;
        this.composing = false;
        control.addEventListener('compositionstart', this.handleCompositionStart);
        control.addEventListener('compositionend', this.handleCompositionEnd);
        control.addEventListener('input', this.handleInput);
        control.addEventListener('blur', this.handleBlur);
        // Synchronize initial content (normally empty at the start of practice).
        this.publish(false);
    }
    /** Remove listeners and release the DOM reference. */
    detach() {
        if (!this.control)
            return;
        this.control.removeEventListener('compositionstart', this.handleCompositionStart);
        this.control.removeEventListener('compositionend', this.handleCompositionEnd);
        this.control.removeEventListener('input', this.handleInput);
        this.control.removeEventListener('blur', this.handleBlur);
        this.control = null;
        this.composing = false;
    }
    get isComposing() {
        return this.composing;
    }
    publish(isComposing) {
        if (!this.control)
            return;
        const snapshot = this.evaluation.updateText(this.control.value, isComposing);
        this.onSnapshot?.(snapshot);
    }
}
exports.NativeImeAdapter = NativeImeAdapter;
