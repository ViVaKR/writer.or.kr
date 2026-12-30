import { IMenuItem } from '@core/interfaces/i-menu-item';
import { IOutletData } from '@core/interfaces/i-outlet-data';
import { MenuMode } from '@core/types/menu-mode.type';
import { IRouteOptions } from '@core/interfaces/i-route.options';
import { RoleList } from '@core/types/role.type';
import { RouteKey } from '@core/types/route-key.type';

/** 표준 라우트의 route.data */
export interface IRouteData {
  menuGroupKeys?: string[];
  extraGroups?: () => IMenuItem[];
  menu?: MenuMode;
  roleOverrides?: NonNullable<IRouteOptions['roleOverrides']>;
  disabledOverrides?: Partial<Record<RouteKey, boolean>>;
  outletData?: IOutletData;
  showBar?: boolean;
  breadcrumb?: string;
  breadcrumIcon?: string;
  reuse?: boolean;
  roles?: RoleList;

  /** 가판 연습 화면의 자판. 없으면 신세벌식 P2 */
  keyLayout?: 'yeomin' | 'p2' | 'gugung' | 'dubeolsik';
}
