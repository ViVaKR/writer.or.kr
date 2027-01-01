import { getTitle, Paths } from '@data/menu-data';
import { buildStandardRoutes } from '@pages/route.factor';

export default buildStandardRoutes(
  [Paths.Guide.url],
  getTitle,
  undefined,
  undefined,
  {
    defaultPath: 'Dashboard',
    pages: [
      'Dashboard',
      'List'
    ],
  });
