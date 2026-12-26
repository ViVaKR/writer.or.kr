import { Component, inject } from '@angular/core';
import { NativeImeDirective } from '@core/directives/native-ime.directive';
import { TypingEvaluationService } from '@core/services/typing/typing-evaluation.service';

@Component({
  imports: [NativeImeDirective],
  selector: 'viv-dubeolsik',
  styleUrl: './dubeolsik.scss',
  templateUrl: './dubeolsik.html',
})
export class Dubeolsik {
  readonly typing = inject(TypingEvaluationService);
  private composing = false;

  constructor() {
    this.typing.startTextSession('안녕하세요 한글 타자 연습입니다.');
  }

  onCompositionStart(): void {
    this.composing = true;
  }

  onCompositionEnd(event: CompositionEvent): void {
    this.composing = false;
    const target = event.target;
    if (target instanceof HTMLTextAreaElement) {
      this.typing.updateText(target.value, false);
    }
  }

  onInput(event: Event): void {
    const target = event.target;
    if (!(target instanceof HTMLTextAreaElement)) return;

    const inputEvent = event as InputEvent;
    this.typing.updateText(
      target.value,
      this.composing || inputEvent.isComposing,
    );
  }
}
