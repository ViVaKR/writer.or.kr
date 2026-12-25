import { ChangeDetectionStrategy, Component } from '@angular/core';
import { BaseDirective } from '@core/directives/base.directive';
import MainLayout from '@layout/main-layout/main-layout';

@Component({
  imports: [
    MainLayout
  ],
  selector: 'grove',
  styleUrl: './grove.scss',
  templateUrl: './grove.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  hostDirectives: [BaseDirective]
})
export default class Grove { }
