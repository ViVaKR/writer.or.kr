import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { MATERIAL_COMMON } from '../../modules/angular-material-modules';
import { UiUxService } from '@core/ui-ux.service';

@Component({
  imports: [
    ...MATERIAL_COMMON
  ],
  selector: 'viv-menu-main',
  styleUrl: './menu-main.scss',
  templateUrl: './menu-main.html',
  changeDetection: ChangeDetectionStrategy.Eager,
})
export class MenuMain {
  private readonly uiuxService = inject(UiUxService);

}
