import { getTitle, Paths } from "@data/menu-data";
import { buildStandardRoutes } from "@pages/route.factor";
export default buildStandardRoutes(
  [Paths.Grove.url],
  getTitle,
  undefined,
  undefined,
  {
    disabledOverrides: {
      'Read': true,
      'Update': true
    }
  }
);
