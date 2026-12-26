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
  constructor() {
    this.typing.startTextSession('안녕하세요 한글 타자 연습입니다.');
  }
}
