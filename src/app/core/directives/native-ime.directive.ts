import { AfterViewInit, Directive, ElementRef, inject, OnDestroy } from '@angular/core';
import { TypingEvaluationService } from '@core/services/typing/typing-evaluation.service';

@Directive({
  selector: '[nativeImeDirective, nativeImeAdapter]',
})
export class NativeImeDirective implements AfterViewInit, OnDestroy {

  private readonly elementRef =
    inject<ElementRef<HTMLInputElement | HTMLTextAreaElement>>(ElementRef);

  private readonly evaluation = inject(TypingEvaluationService);

  private readonly adapter = new NativeImeAdapter(this.evaluation);

  ngAfterViewInit(): void {
    this.adapter.attach(this.elementRef.nativeElement as NativeTextControl);
  }

  ngOnDestroy(): void {
    this.adapter.detach();
  }

}
