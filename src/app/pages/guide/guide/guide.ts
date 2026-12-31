import { ChangeDetectionStrategy, Component } from '@angular/core';
import { BaseDirective } from '@core/directives/base.directive';
import MainLayout from '@layout/main-layout/main-layout';

@Component({
  imports: [MainLayout],
  selector: 'guide',
  styleUrl: './guide.scss',
  templateUrl: './guide.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  hostDirectives: [BaseDirective]
})
export default class Guide { }
