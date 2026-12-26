
import {
  computed,
  Injectable,
  signal,
} from '@angular/core';

import {
  TypingContentFilter,
  TypingContentItem,
} from '@core/interfaces/typing/typing-content';

@Injectable({
  providedIn: 'root',
})
export class TypingContentService {

  private readonly catalogState =
    signal<readonly TypingContentItem[]>([]);

  private readonly filterState =
    signal<TypingContentFilter>({});

  private readonly currentIndexState = signal(0);

  readonly catalog = this.catalogState.asReadonly();

  readonly filter = this.filterState.asReadonly();

  readonly available = computed(() => {
    const filter = this.filterState();

    return this.catalogState().filter(item => {
      const categoryMatches =
        !filter.category ||
        item.category === filter.category;

      const difficultyMatches =
        !filter.difficulty ||
        item.difficulty === filter.difficulty;

      const stageMatches =
        !filter.stage ||
        item.stage === filter.stage;

      return (
        categoryMatches &&
        difficultyMatches &&
        stageMatches
      );
    });
  });

  // readonly available = computed(() => {
  //   const filter = this.filterState();

  //   return this.catalogState().filter(item => {
  //     const categoryMatches =
  //       !filter.category ||
  //       item.category === filter.category;

  //     const difficultyMatches =
  //       !filter.difficulty ||
  //       item.difficulty === filter.difficulty;

  //     return categoryMatches && difficultyMatches;
  //   });
  // });

  readonly current = computed(() => {
    const items = this.available();

    if (items.length === 0) return null;

    return items[this.currentIndexState()] ?? items[0];
  });

  readonly total = computed(() => this.available().length);

  readonly currentNumber = computed(() =>
    this.total() === 0
      ? 0
      : this.currentIndexState() + 1
  );

  readonly hasNext = computed(() =>
    this.currentIndexState() < this.total() - 1
  );

  readonly isEmpty = computed(() => this.total() === 0);

  /**
   * Register a content catalog.
   */
  load(items: readonly TypingContentItem[]): void {
    this.catalogState.set([...items]);
    this.currentIndexState.set(0);
  }

  /**
   * Apply category/difficulty filters.
   */
  setFilter(filter: TypingContentFilter): void {
    this.filterState.set({ ...filter });
    this.currentIndexState.set(0);
  }

  /**
   * Select a specific content item.
   */
  select(id: string): TypingContentItem | null {
    const index = this.available().findIndex(
      item => item.id === id,
    );

    if (index < 0) return null;

    this.currentIndexState.set(index);

    return this.current();
  }

  /**
   * Move to the next item.
   * Returns null when the current item is the last one.
   */
  next(): TypingContentItem | null {
    const nextIndex = this.currentIndexState() + 1;

    if (nextIndex >= this.total()) return null;

    this.currentIndexState.set(nextIndex);

    return this.current();
  }

  /**
   * Move to the previous item.
   */
  previous(): TypingContentItem | null {
    const previousIndex = this.currentIndexState() - 1;

    if (previousIndex < 0) return null;

    this.currentIndexState.set(previousIndex);

    return this.current();
  }

  /**
   * Restart the current content item.
   *
   * Evaluation reset is handled by the caller.
   */
  restart(): TypingContentItem | null {
    return this.current();
  }

  /**
   * Reset content selection and filters.
   */
  reset(): void {
    this.filterState.set({});
    this.currentIndexState.set(0);
  }
}
