import { Route } from "@angular/router";
import { IMenuItem } from "@core/interfaces/i-menu-item";
import { IOutletData } from "@core/interfaces/i-outlet-data";
import { IRouteData } from "@core/interfaces/i-route-data";

// data 만들기
export const page = (item: IMenuItem, outlet: Partial<IOutletData> = {}): IRouteData => ({
  showBar: true,
  outletData: {
    layout: 'default',
    title: item.ko,
    textColor: item.color,
    ...outlet,
  },
});

// 라우트 한 줄 만들기
export const pageRoute = (
  item: IMenuItem,
  loadComponent: Route['loadComponent'],
  outlet: Partial<IOutletData> = {},
): Route => ({
  path: item.url,
  title: item.ko,
  loadComponent,
  data: page(item, outlet),
});
