import { Routes } from "@angular/router";
import { Roles } from "@core/constants/role.constants";
import { toKebabCase } from "@core/constants/utility.contants";
import { routeAccessGuard } from "@core/guards/route-access-guard";
import { IMenuItem } from "@core/interfaces/i-menu-item";
import { IOutletData } from "@core/interfaces/i-outlet-data";
import { IRouteOptions } from "@core/interfaces/i-route.options";
import { NavKey, NavKeyType } from "@core/types/nav-key.type";
import { RoleList } from "@core/types/role.type";
import { RouteKey } from "@core/types/route-key.type";
import { Icons } from "@shared/icon.constants";

export const buildStandardRoutes = (
  baseNames: string | string[],
  getTitle: (key: NavKeyType) => string,
  extraGroups?: () => IMenuItem[],
  extraChildren?: Routes,
  options?: IRouteOptions,
): Routes => {
  const names = Array.isArray(baseNames) ? baseNames : [baseNames];
  const primary = toKebabCase(names[0]);
  const Lc = (path: string) => () => import(`./${primary}/${path}/${path}.ts`);

  const { disabledOverrides = {} } = options ?? {};
  const { roleOverrides = {} } = options ?? {};
  // const sharedData = { menuGroupKeys: names, extraGroups, roleOverrides, disabledOverrides };
  const sharedData = { menuGroupKeys: names, extraGroups, roleOverrides, disabledOverrides, hideAutoGroups: options?.hideAutoGroups ?? false };

  const {
    layout = 'default',
    theme,
    animation = 'fade',
    icon = Icons.NaturePeople,
    showBar = true,
    showBarOverrides = {},
    showLeft = true,
    showHeader = true,
    showFooter = true,
    showFooterOverrides = {},
    defaultPath = NavKey.Dashboard,
  } = options ?? {};

  const resolveShowBar = (routeName: RouteKey): boolean => showBarOverrides[routeName] ?? showBar;

  const resolveShowFooter = (showFooterName: RouteKey): boolean => showFooterOverrides[showFooterName] ?? showFooter;

  const resolveRoles = (key: keyof typeof roleOverrides): RoleList => roleOverrides[key] ?? Roles.Public;

  const makeOutletData = (title: string, routeName?: RouteKey): IOutletData => ({
    layout,
    theme,
    animation,
    title,
    icon,
    showLeft,
    showHeader,
    showFooter: routeName ? resolveShowFooter(routeName) : showFooter,
  });

  const data = (
    /** 제목 */
    title: string,

    /** 권한 명 */
    roles: RoleList = Roles.Public,

    /** 라우트 이름  */
    routeName: RouteKey,
  ) => ({
    ...sharedData,
    showBar: resolveShowBar(routeName),
    breadcrumb: title,
    breadcrumIcon: Icons.AutoStories,
    reuse: false,
    roles: [...roles],
    outletData: makeOutletData(title, routeName),
  });
  return [
    {
      path: '',
      loadComponent: Lc(primary),
      canActivateChild: [routeAccessGuard],
      data: {
        ...sharedData,
        outletData: makeOutletData(primary),
      },
      children: [
        { path: '', redirectTo: defaultPath, pathMatch: 'full' },

        // Dashboard
        {
          path: NavKey.Dashboard,
          loadComponent: Lc(`${primary}-${NavKey.Dashboard}`),
          data: data(getTitle(NavKey.Dashboard), resolveRoles(NavKey.Dashboard), NavKey.Dashboard),
        },

        // List
        {
          path: NavKey.List,
          loadComponent: Lc(`${primary}-${NavKey.List}`),
          data: data(getTitle(NavKey.List), resolveRoles(NavKey.List), NavKey.List),
        },

        // Create (Form)
        {
          path: NavKey.Create,
          loadComponent: Lc(`${primary}-${NavKey.Create}`),
          data: data(getTitle(NavKey.Create), resolveRoles(NavKey.Create), NavKey.Create),
        },

        // Update by id (Form)
        {
          path: `${NavKey.Update}/:id`,
          loadComponent: Lc(`${primary}-${NavKey.Update}`),
          data: data(getTitle(NavKey.Update), resolveRoles(NavKey.Update), NavKey.Update),
        },

        // Read
        {
          path: `${NavKey.Read}`,
          loadComponent: Lc(`${primary}-${NavKey.Read}`),
          data: data(getTitle(NavKey.Read), resolveRoles(NavKey.Read), NavKey.Read),
        },

        // Read by id
        {
          path: `${NavKey.Read}/:id`,
          loadComponent: Lc(`${primary}-${NavKey.Read}`),
          data: data(getTitle(NavKey.Read), resolveRoles(NavKey.Read), NavKey.Read),
        },

        ...(extraChildren ?? []).map((route) => ({
          ...route,
          data: { ...sharedData, ...(route.data ?? {}) },
        })),

        { path: '**', redirectTo: defaultPath },
      ],
    },
  ] as Routes;
}
