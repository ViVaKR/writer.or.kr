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
import { itemOf, pageTitle } from "@data/menu-data";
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
  const Lc = (path: string) => () =>
    import(`./${primary}/${path.toLowerCase()}/${path.toLowerCase()}.ts`);

  const {
    layout = "default",
    theme,
    animation = "fade",
    icon = Icons.NaturePeople,
    showBar = true,
    showBarOverrides = {},
    showLeft = true,
    showHeader = true,
    showFooter = true,
    showFooterOverrides = {},
    outletOverrides = {},
    defaultPath = NavKey.Dashboard,
    pages = Object.values(NavKey),
    menu = "both",
    roleOverrides = {},
  } = options ?? {};

  // 만들지 않는 화면은 기본 메뉴에서도 막는다
  const disabledOverrides: Record<string, boolean> = {
    ...(options?.disabledOverrides as Record<string, boolean> | undefined),
  };
  for (const key of Object.values(NavKey)) {
    if (!pages.includes(key)) disabledOverrides[key] = true;
  }

  const sharedData: IRouteData = {
    menuGroupKeys: names,
    extraGroups,
    menu,
    roleOverrides,
    disabledOverrides,
  };

  const barMap = showBarOverrides as Record<string, boolean | undefined>;
  const footerMap = showFooterOverrides as Record<string, boolean | undefined>;
  const overrideMap = outletOverrides as Record<string, Partial<IOutletData> | undefined>;

  const resolveShowBar = (routeName: RouteKey): boolean =>
    barMap[routeName] ?? showBar;

  const resolveShowFooter = (routeName: RouteKey): boolean =>
    footerMap[routeName] ?? showFooter;

  const resolveRoles = (key: keyof typeof roleOverrides): RoleList =>
    roleOverrides[key] ?? Roles.Public;

  const mergeOutletData = (
    base: IOutletData,
    override?: Partial<IOutletData>,
  ): IOutletData => {
    if (!override) return base;

    return {
      ...base,
      ...override,
      meta: {
        ...base.meta,
        ...override.meta,
      },
    };
  };

  const makeOutletData = (title: string, routeName?: RouteKey): IOutletData => {
    const base: IOutletData = {
      layout,
      theme,
      animation,
      title,
      textColor: itemOf(names[0])?.color,
      icon,
      showLeft,
      showHeader,
      showFooter: routeName ? resolveShowFooter(routeName) : showFooter,
    };

    return routeName ? mergeOutletData(base, overrideMap[routeName]) : base;
  };

  const buildRouteData = (routeName: RouteKey): IRouteData => {
    const title = pageTitle(names[0], routeName);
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

  // 화면별 주소. read 는 id 없이도 연다
  const paths: Record<RouteKey, string[]> = {
    Dashboard: ["Dashboard"],
    List: ["List"],
    Create: ["Create"],
    Update: ["Update/:id"],
    Read: ["Read", "Read/:id"],
  };

  const standard: Routes = pages.flatMap((key) =>
    paths[key].map((path) => ({
      path,
      loadComponent: Lc(`${primary}-${key}`),
      data: buildRouteData(key),
    })),
  );

  const mergedExtraChildren: Routes = (extraChildren ?? []).map((route) => {
    const baseOutlet = makeOutletData(
      typeof route.title === "string" ? route.title : primary,
    );
    const customOutlet =
      (route.data?.["outletData"] as Partial<IOutletData> | undefined) ?? {};

    return {
      ...route,
      data: {
        ...sharedData,
        ...route.data,
        outletData: mergeOutletData(baseOutlet, customOutlet),
      },
    };
  });

  return [
    {
      path: "",
      loadComponent: Lc(primary),
      canActivateChild: [routeAccessGuard],
      data: {
        ...sharedData,
        outletData: makeOutletData(primary),
      },
      children: [
        { path: "", redirectTo: defaultPath, pathMatch: "full" },
        ...standard,
        ...mergedExtraChildren,
        { path: "**", redirectTo: defaultPath },
      ],
    },
  ] as Routes;
};
