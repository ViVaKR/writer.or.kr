import { LayoutType } from "@core/types/layout.type";
import { RoleList } from "@core/types/role.type";
import { RouteKey } from "@core/types/route-key.type";
import { ThemeType } from "@core/types/theme.type";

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
    dashboard?: boolean;
    list?: boolean;
    create?: boolean;
    update?: boolean;
    read?: boolean;
  };

  // ── 역할 오버라이드 ──────────────────────
  roleOverrides?: {
    dashboard?: RoleList;
    list?: RoleList;
    create?: RoleList;
    update?: RoleList;
    read?: RoleList;
  };

  disabledOverrides?: {
    dashboard?: boolean;
    list?: boolean;
    create?: boolean;
    update?: boolean;
    read?: boolean;
  };

  // 라우트별 개별 오버라이
  showFooterOverrides?: {
    dashboard?: boolean;
    list?: boolean;
    create?: boolean;
    update?: boolean;
    read?: boolean;
  };

  defaultPath?: RouteKey | (string & {});

  // 기본제공 카테고리 숨김 또는 표현용
  hideAutoGroups?: boolean;
}
