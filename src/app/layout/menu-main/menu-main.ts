import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { MATERIAL_COMMON } from '../../modules/angular-material-modules';
import { UiUxService } from '@core/ui-ux.service';
import { MenuDataService } from '@core/services/menu/menu-data.service';

@Component({
  imports: [
    ...MATERIAL_COMMON
  ],
  selector: 'menu-main',
  styleUrl: './menu-main.scss',
  templateUrl: './menu-main.html',
  changeDetection: ChangeDetectionStrategy.Eager,
})
export class MenuMain {

  private readonly menuData = inject(MenuDataService);
  private readonly uiuxService = inject(UiUxService);

  mainGroup = this.menuData.mainGroup;
  isMobile = this.uiuxService.isMobile;
  isTablet = this.uiuxService.isTablet;
}
