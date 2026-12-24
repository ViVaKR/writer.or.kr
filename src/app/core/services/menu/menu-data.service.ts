import { computed, inject, Service } from '@angular/core';
import { IMenuItem } from '@core/interfaces/i-menu-item';
import { MenuCreateService } from '@core/services/menu/menu-create.service';
import { Paths } from '@data/menu-data';

@Service()
export class MenuDataService {

  private creae = inject(MenuCreateService);
  private readonly rootGroup: IMenuItem[] = [
    Paths.Taja,
    Paths.Yeomin,
    Paths.Help
  ];

  // 메인메뉴
  readonly mainGroup = computed<IMenuItem[]>(() => this.creae.createRootMenu(this.rootGroup));
}
