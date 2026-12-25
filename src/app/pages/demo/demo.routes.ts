import { NavKey } from "@core/types/nav-key.type";
import { getTitle, Paths } from "@data/menu-data";
import { buildStandardRoutes } from "@pages/route.factor";
export default buildStandardRoutes(
  [Paths.Demo.url],
  getTitle,
  undefined,
  // 번호 없이 누르면 대시보드로 보냄
  undefined,
  {
    defaultPath: NavKey.Dashboard,
    showHeader: true,
    showLeft: true,
    showFooter: false,
    disabledOverrides: {
      create: true,
      update: true,

    }
  }
);
