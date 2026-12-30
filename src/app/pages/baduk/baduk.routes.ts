import { getTitle, Paths } from "@data/menu-data";
import { buildStandardRoutes } from "@pages/route.factor";
export default buildStandardRoutes(
  [Paths.Baduk.url],
  getTitle,
  undefined,
  undefined,
  {
    layout: 'default',
    defaultPath: 'dashboard',
    animation: 'default',
    showHeader: true,
    showBar: true,
    showFooter: false,
    pages: ['dashboard'],
  }
);
