import { Routes } from "@angular/router";
import { Roles } from "@core/constants/role.constants";
import { toKebabCase } from "@core/constants/utility.contants";
import { routeAccessGuard } from "@core/guards/route-access-guard";
import { IMenuItem } from "@core/interfaces/i-menu-item";
import { IOutletData } from "@core/interfaces/i-outlet-data";
import { IRouteData } from "@core/interfaces/i-route-data";
import { IRouteOptions } from "@core/interfaces/i-route.options";
import { NavKey, NavKeyType } from "@core/types/nav-key.type";
import { RoleList } from "@core/types/role.type";
import { RouteKey } from "@core/types/route-key.type";
import { customTitle } from "@data/menu-data";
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
  const Lc = (path: string) => () => import(`./${primary}/${path.toLowerCase()}/${path.toLowerCase()}.ts`);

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
    pages = Object.values(NavKey),
    menu = 'both',
    roleOverrides = {},
  } = options ?? {};

  // 만들지 않는 화면은 기본 메뉴에서도 막는다
  const disabledOverrides = { ...options?.disabledOverrides };
  for (const key of Object.values(NavKey)) {
    if (!pages.includes(key)) disabledOverrides[key] = true;
  }

  const sharedData: IRouteData = { menuGroupKeys: names, extraGroups, menu, roleOverrides, disabledOverrides };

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

  const data = (routeName: RouteKey): IRouteData => {
    const title = customTitle(names[0], routeName) ?? getTitle(routeName);
    return {
      ...sharedData,
      showBar: resolveShowBar(routeName),
      breadcrumb: title,
      breadcrumIcon: Icons.AutoStories,
      reuse: false,
      roles: [...resolveRoles(routeName)],
      outletData: makeOutletData(title, routeName),
    };
  };

  // const data = (routeName: RouteKey): IRouteData => ({
  //   ...sharedData,
  //   showBar: resolveShowBar(routeName),
  //   breadcrumb: getTitle(routeName),
  //   breadcrumIcon: Icons.AutoStories,
  //   reuse: false,
  //   roles: [...resolveRoles(routeName)],
  //   outletData: makeOutletData(getTitle(routeName), routeName),
  // });

  // 화면별 주소. read 는 id 없이도 연다
  const paths: Record<RouteKey, string[]> = {
    Dashboard: ['Dashboard'],
    List: ['List'],
    Create: ['Create'],
    Update: ['Update/:id'],
    Read: ['Read', 'Read/:id'],
  };

  const standard: Routes = pages.flatMap((key) =>
    paths[key].map((path) => ({
      path,
      loadComponent: Lc(`${primary}-${key}`),
      data: data(key),
    })),
  );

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

        ...standard,

        ...(extraChildren ?? []).map((route) => ({
          ...route,
          data: { ...sharedData, ...route.data },
        })),

        { path: '**', redirectTo: defaultPath },
      ],
    },
  ] as Routes;
}
