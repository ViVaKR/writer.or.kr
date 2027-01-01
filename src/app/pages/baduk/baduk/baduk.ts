import { ChangeDetectionStrategy, Component } from '@angular/core';
import { BaseDirective } from '@core/directives/base.directive';
import MainLayout from '@layout/main-layout/main-layout';

@Component({
  imports: [MainLayout],
  selector: 'baduk',
  styleUrl: './baduk.scss',
  templateUrl: './baduk.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  hostDirectives: [BaseDirective]
})
export default class Baduk {

}
