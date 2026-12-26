/**
 * Shared typing content contract.
 *
 * Content is independent of the input method.
 * P2 and Dubeolsik can use the same Hangul targets.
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

export interface TypingContentItem {
  readonly id: string;
  readonly category: TypingContentCategory;
  readonly difficulty: TypingDifficulty;
  readonly title: string;
  readonly text: string;
  readonly tags?: readonly string[];
}

export interface TypingContentFilter {
  readonly category?: TypingContentCategory;
  readonly difficulty?: TypingDifficulty;
}

export interface TypingContentCatalog {
  readonly items: readonly TypingContentItem[];
}
