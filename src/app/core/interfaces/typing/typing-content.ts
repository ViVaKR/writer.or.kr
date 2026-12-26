
/**
 * Shared typing content contract.
 *
 * Independent from keyboard layout and input engine.
 * P2 and Dubeolsik share the same Hangul targets.
 */

export type TypingContentCategory =
  | 'jamo'
  | 'syllable'
  | 'complex'
  | 'final-consonant'
  | 'double-final'
  | 'word'
  | 'sentence'
  | 'long-text';

export type TypingDifficulty = 1 | 2 | 3;

export type TypingCurriculumStage =
  | 'jamo'
  | 'syllable'
  | 'practice';

export type TypingFrequencyTier =
  | 'common'
  | 'general'
  | 'advanced';

export interface TypingContentItem {
  readonly id: string;
  readonly category: TypingContentCategory;
  readonly difficulty: TypingDifficulty;
  readonly title: string;
  readonly text: string;

  /** Educational curriculum stage. */
  readonly stage?: TypingCurriculumStage;

  /** Display order within the curriculum. */
  readonly order?: number;

  /** What the learner practices. */
  readonly learningFocus?: string;

  /**
   * Qualitative frequency tier.
   * Not a statistical corpus rank.
   */
  readonly frequencyTier?: TypingFrequencyTier;

  readonly tags?: readonly string[];
}

export interface TypingContentFilter {
  readonly category?: TypingContentCategory;
  readonly difficulty?: TypingDifficulty;
  readonly stage?: TypingCurriculumStage;
}

export interface TypingContentCatalog {
  readonly items: readonly TypingContentItem[];
}
