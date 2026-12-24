import { ChangeDetectionStrategy, Component } from '@angular/core';
import { BaseDirective } from '@core/directives/base.directive';
import { MainLayout } from '@layout/main-layout/main-layout';

@Component({
  imports: [
    MainLayout
  ],
  selector: 'yeomin',
  styleUrl: './yeomin.scss',
  templateUrl: './yeomin.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  hostDirectives: [BaseDirective]
})
export default class Yeomin { }
