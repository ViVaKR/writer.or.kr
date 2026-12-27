
import { AfterViewInit, Component, ElementRef, inject, ViewChild } from '@angular/core';

import { NativeImeDirective } from
  '@core/directives/native-ime.directive';

import { TypingEvaluationService } from
  '@core/services/typing/typing-evaluation.service';

import { TypingContentService } from
  '@core/services/typing/typing-content.service';

import { DUBEOLSIK_CONTENT } from
  './data/dubeolsik-content';
import { MATERIAL_COMMON } from '@modules/angular-material-modules';
import { TypingCurriculumStage, TypingDifficulty } from '@core/interfaces/typing/typing-content';

@Component({
  selector: 'viv-dubeolsik',
  standalone: true,
  imports: [
    NativeImeDirective,
    ...MATERIAL_COMMON
  ],
  templateUrl: './dubeolsik.html',
  styleUrl: './dubeolsik.scss',
})

export default class Dubeolsik implements AfterViewInit {

  @ViewChild('typingInput')
  private typingInput!: ElementRef<HTMLTextAreaElement>;

  readonly typing = inject(TypingEvaluationService);
  readonly content = inject(TypingContentService);

  constructor() {
    this.content.load(DUBEOLSIK_CONTENT);
  }

  ngAfterViewInit(): void {
    this.startCurrent();
  }

  startCurrent(): void {
    const item = this.content.current();

    if (!item) return;

    // 1. Create a new evaluation session.
    this.typing.startTextSession(item.text);

    // 2. Clear the input control.
    const input = this.typingInput.nativeElement;
    input.value = '';

    // 3. Synchronize the empty value with the new session.
    this.typing.updateText('', false);

    // 4. Focus the input.
    input.focus();
  }

  setStage(stage: TypingCurriculumStage): void {
    // this.content.setFilter({ stage });
    this.content.setFilter({
      ...this.content.filter(),
      stage,
    });

    this.startCurrent();
  }

  setDifficulty(difficulty: TypingDifficulty): void {
    this.content.setFilter({
      ...this.content.filter(),
      difficulty,
    });

    this.startCurrent();
  }
  next(): void {
    if (!this.content.next()) return;

    this.startCurrent();
  }

  previous(): void {
    if (!this.content.previous()) return;

    this.startCurrent();
  }

  restart(): void {
    if (!this.content.restart()) return;

    this.startCurrent();
  }
}
