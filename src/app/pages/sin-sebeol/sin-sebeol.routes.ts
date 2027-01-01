import { getTitle, Paths } from '@data/menu-data';
import { buildStandardRoutes } from '@pages/route.factor';

export default buildStandardRoutes([Paths.SinSebeol.url], getTitle,
  undefined,
  undefined, {
  pages: ['Dashboard'],
});
