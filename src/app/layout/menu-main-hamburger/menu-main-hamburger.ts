import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { MenuDataService } from '@core/services/menu/menu-data.service';
import { MATERIAL_COMMON } from '@modules/angular-material-modules';

@Component({
  imports: [
    ...MATERIAL_COMMON
  ],
  selector: 'menu-main-hamburger',
  styleUrl: './menu-main-hamburger.scss',
  templateUrl: './menu-main-hamburger.html',
  changeDetection: ChangeDetectionStrategy.Eager,
})
export default class MenuMainHamburger {
  private readonly menuData = inject(MenuDataService);
  navGroup = this.menuData.mainGroup;
}
