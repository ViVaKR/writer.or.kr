import { AfterViewInit, Directive, ElementRef, inject, OnDestroy } from '@angular/core';
import { NativeImeAdapter, NativeTextControl } from '@core/interfaces/typing/typing-evaluatior';
import { TypingEvaluationService } from '@core/services/typing/typing-evaluation.service';

@Directive({
  selector: '[nativeImeAdapter]',
  standalone: true,
})
export class NativeImeDirective implements AfterViewInit, OnDestroy {

  private readonly elementRef =
    inject<ElementRef<HTMLTextAreaElement>>(ElementRef);

  private readonly evaluation =
    inject(TypingEvaluationService);

  private readonly adapter =
    new NativeImeAdapter(this.evaluation);

  ngAfterViewInit(): void {
    this.adapter.attach(
      this.elementRef.nativeElement as NativeTextControl
    );
  }

  ngOnDestroy(): void {
    this.adapter.detach();
  }

}
