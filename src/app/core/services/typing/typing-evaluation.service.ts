import { computed, Injectable, Service, signal } from '@angular/core';
import { KeySequenceEvaluator, KeySequenceSnapshot, TextEvaluationSnapshot, TextTypingEvaluator, TypingMetrics } from '@core/interfaces/typing/typing-evaluatior';

/**
 * One Angular-facing state container for all typing modes.
 *
 * P2 continues to submit physical key strokes.
 * Dubeolsik Native IME and Web IME submit the complete current text value.
 * The input engines are deliberately not merged here.
 */
export type TypingSessionSnapshot =
  | KeySequenceSnapshot
  | TextEvaluationSnapshot;

type ActiveEvaluator =
  | KeySequenceEvaluator
  | TextTypingEvaluator
  | null;

@Injectable({ providedIn: 'root' })
export class TypingEvaluationService {
  private readonly activeEvaluator = signal<ActiveEvaluator>(null);
  private readonly snapshotState = signal<TypingSessionSnapshot | null>(null);

  /** Read-only snapshot for components and templates. */
  readonly snapshot = this.snapshotState.asReadonly();

  /** Common metrics, independent of the active input method. */
  readonly metrics = computed<TypingMetrics | null>(
    () => this.snapshotState(),
  );

  readonly mode = computed<TypingMetrics['mode'] | null>(
    () => this.snapshotState()?.mode ?? null,
  );

  readonly isCompleted = computed(
    () => this.snapshotState()?.completed ?? false,
  );

  /**
   * Start a text-based session.
   * Used by both the operating-system IME and the browser-owned Web IME.
   */
  startTextSession(expectedText: string): TextEvaluationSnapshot {
    const evaluator = new TextTypingEvaluator(expectedText);
    this.activeEvaluator.set(evaluator);

    const initial = evaluator.snapshot();
    this.snapshotState.set(initial);
    return initial;
  }

  /**
   * Submit the textarea/input's COMPLETE value, not InputEvent.data.
   * isComposing must remain true until the IME composition is committed.
   */
  updateText(
    completeValue: string,
    isComposing = false,
  ): TextEvaluationSnapshot {
    const evaluator = this.requireTextEvaluator();
    const next = evaluator.update(completeValue, isComposing);
    this.snapshotState.set(next);
    return next;
  }

  /** Start a physical-key session, preserving the existing P2 model. */
  startKeySequence(expectedKeys: string): KeySequenceSnapshot {
    const evaluator = new KeySequenceEvaluator(expectedKeys);
    this.activeEvaluator.set(evaluator);

    const initial = evaluator.snapshot();
    this.snapshotState.set(initial);
    return initial;
  }

  /** Submit one physical key token, e.g. the value returned by readKey(). */
  inputKey(key: string): KeySequenceSnapshot {
    const evaluator = this.requireKeyEvaluator();
    const next = evaluator.input(key);
    this.snapshotState.set(next);
    return next;
  }

  /** Reset the active session without changing its target. */
  reset(): TypingSessionSnapshot | null {
    const evaluator = this.activeEvaluator();
    if (!evaluator) {
      this.snapshotState.set(null);
      return null;
    }

    const next = evaluator.reset();
    this.snapshotState.set(next);
    return next;
  }

  /** End and clear the current session. */
  clear(): void {
    this.activeEvaluator.set(null);
    this.snapshotState.set(null);
  }

  private requireTextEvaluator(): TextTypingEvaluator {
    const evaluator = this.activeEvaluator();
    if (!(evaluator instanceof TextTypingEvaluator)) {
      throw new Error(
        'No text typing session is active. Call startTextSession() first.',
      );
    }
    return evaluator;
  }

  private requireKeyEvaluator(): KeySequenceEvaluator {
    const evaluator = this.activeEvaluator();
    if (!(evaluator instanceof KeySequenceEvaluator)) {
      throw new Error(
        'No key-sequence session is active. Call startKeySequence() first.',
      );
    }
    return evaluator;
  }
}
