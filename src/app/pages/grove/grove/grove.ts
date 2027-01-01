import { ChangeDetectionStrategy, Component } from '@angular/core';
import { BaseDirective } from '@core/directives/base.directive';
import MainLayout from '@layout/main-layout/main-layout';

@Component({
  imports: [MainLayout],
  selector: 'grove',
  styleUrl: './grove.scss',
  templateUrl: './grove.html',
  hostDirectives: [BaseDirective],
  changeDetection: ChangeDetectionStrategy.Eager,
})
export default class Grove { }
