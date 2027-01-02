import { LayoutType } from "@core/types/layout.type";
import { RoleList } from "@core/types/role.type";
import { MenuMode } from "@core/types/menu-mode.type";
import { RouteKey } from "@core/types/route-key.type";
import { ThemeType } from "@core/types/theme.type";
import { IOutletData } from "@core/interfaces/i-outlet-data";

export interface IRouteOptions {
  layout?: LayoutType;
  theme?: ThemeType;
  animation?: 'default' | 'slide' | 'zoom' | 'fade' | 'none';
  disabled?: boolean;

  // ── OutletData 레이아웃 제어 ─────────────
  showLeft?: boolean;    // ✅ 사이드바 (기본 true)
  showHeader?: boolean;  // ✅ 헤더 (기본 true)
  showFooter?: boolean;  // ✅ 푸터 (기본 true)

  icon?: string;

  // ── 전체 showBar 기본값 ──────────────────
  showBar?: boolean; // 전체 기본값

  showBarOverrides?: { // 라우트별 개별 오버라이
    Dashboard?: boolean;
    List?: boolean;
    Create?: boolean;
    Update?: boolean;
    Read?: boolean;
  };

  // ── 역할 오버라이드 ──────────────────────
  roleOverrides?: {
    Dashboard?: RoleList;
    List?: RoleList;
    Create?: RoleList;
    Update?: RoleList;
    Read?: RoleList;
  };

  disabledOverrides?: {
    Dashboard?: boolean;
    List?: boolean;
    Create?: boolean;
    Update?: boolean;
    Read?: boolean;
  };

  // 라우트별 개별 오버라이
  showFooterOverrides?: {
    Dashboard?: boolean;
    List?: boolean;
    Create?: boolean;
    Update?: boolean;
    Read?: boolean;
  };
  // ── 라우트별 OutletData 오버라이드 ────────
  outletOverrides?: Partial<Record<RouteKey, Partial<IOutletData>>>;

  defaultPath?: RouteKey | (string & {});

  /** 만들 CRUD 화면. 생략하면 전부. 빠진 화면은 라우트가 없고 기본 메뉴에서도 막힌다 */
  pages?: RouteKey[];

  /** 왼쪽 메뉴 구성 (기본 both) */
  menu?: MenuMode;
}
