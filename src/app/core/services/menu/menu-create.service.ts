import { Service } from '@angular/core';
import { IMenuItem } from '@core/interfaces/i-menu-item';
import { NavKey } from '@core/types/nav-key.type';
import { RoleOverrides } from '@core/types/role.type';
import { customTitle, getTitle, Paths } from '@data/menu-data';
import { Icons } from '@shared/icon.constants';

@Service()
export class MenuCreateService {

  createRootMenu(rootGroups: IMenuItem[]): IMenuItem[] {
    return rootGroups.map((menu, index) => {
      return {
        ...menu,
        id: index,
        icon: menu.icon || Icons.NaturePeople
      }
    });
  }

  createGroupsByKeys(
    keys: string[],
    roleOverrides: RoleOverrides = {},
  ): IMenuItem[] {
    return keys
      .map(key => (Paths as Record<string, any>)[key])
      .filter(p => !!p?.url)
      .map((p, index) => ({
        ...p,
        id: index,
        expanded: index === 0,
        children: () => this.getDefaultMenuItems(p, roleOverrides)
      } as IMenuItem));
  }

  getDefaultMenuItems(
    items: IMenuItem,
    roleOverrides: any = {},
  ) {
    const badge = this.buildBadge(items);
    const defs = [
      { id: 0, title: getTitle(NavKey.Dashboard), path: NavKey.Dashboard, exact: false, key: NavKey.Dashboard },
      { id: 1, title: getTitle(NavKey.List), path: NavKey.List, exact: true, key: NavKey.List },
      { id: 2, title: getTitle(NavKey.Create), path: NavKey.Create, exact: true, key: NavKey.Create },
      { id: 3, title: getTitle(NavKey.Update), path: NavKey.Update, exact: true, key: NavKey.Update },
      { id: 4, title: getTitle(NavKey.Read), path: NavKey.Read, exact: true, key: NavKey.Read },
    ];

    return defs.map(d => {
      const roles = roleOverrides[d.key];
      return {
        id: d.id,
        // title: d.title,
        title: customTitle(items.url!, d.key) ?? d.title,
        en: d.key,
        url: `/${items.url}/${d.path}`,
        icon: Icons.NaturePeople,
        exact: d.exact,
        badge,
        access: !roles || roles.length === 0
          ? undefined
          : {
            requiresAuth: true, roles: [...roles]
          }
      };
    });
  }
  private buildBadge(items: IMenuItem) {
    return {
      show: () => !!items.badge?.show(),
      text: () => items.badge?.text?.() ?? '',
    };
  }

}
