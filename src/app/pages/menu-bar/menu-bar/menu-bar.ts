import { Component, inject } from '@angular/core';
import { UiUxService } from '@core/ui-ux.service';
import { RouterLink } from '@angular/router';
import { MATERIAL_COMMON } from '@modules/angular-material-modules';
import { ThemeService } from '@core/services/ui/theme.service';
import { MenuMain } from '@layout/menu-main/menu-main';

@Component({
  selector: 'menu-bar',
  imports: [
    RouterLink,
    ...MATERIAL_COMMON,
    MenuMain
  ],
  styleUrl: './menu-bar.scss',
  templateUrl: './menu-bar.html',
})
export default class MenuBar {
  private readonly uiuxService = inject(UiUxService);
  readonly theme = inject(ThemeService);
  isMobile = this.uiuxService.isMobile;
}
