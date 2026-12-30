import { IRouteData } from "@core/interfaces/i-route-data";
import { getTitle, Paths } from "@data/menu-data";
import { buildStandardRoutes } from "@pages/route.factor";
import { Icons } from "@shared/icon.constants";

const page = (title: string): IRouteData => ({
  showBar: true,
  outletData: { layout: 'default', title },
});

export default buildStandardRoutes(

  [Paths.Gapan.url],
  getTitle,
  () => [
    {
      id: 'gapan',
      title: '가판',
      icon: Icons.Prayer,
      children: () => [
        { id: 0, ...Paths.Yeomin },
        // sample
        { id: 1, ...Paths.Gapan, url: 'dashboard', ko: '신세벌식', title: 'P2', en: 'P2', disabled: true },
        { id: 2, ...Paths.SinSebeol },
        { id: 3, ...Paths.Gugung },
        { id: 4, ...Paths.Dubeolsik }
      ],
    },
  ],
  [
    {
      path: Paths.Yeomin.url,
      title: Paths.Yeomin.ko,
      loadComponent: () => import('./gapan-dashboard/gapan-dashboard'),
      data: { ...page('여민'), keyLayout: 'yeomin' } satisfies IRouteData,
    },
    {
      path: Paths.SinSebeol.url,
      title: Paths.SinSebeol.ko,
      loadComponent: () => import('@pages/sin-sebeol/sin-sebeol/sin-sebeol'),
      data: { ...page('P2'), keyLayout: 'yeomin' } satisfies IRouteData,
    },
    {
      path: Paths.Gugung.url,
      title: Paths.Gugung.ko,
      loadComponent: () => import('@pages/gugung/gugung/gugung'),
      data: page('구궁'),
    },
    {
      path: Paths.Dubeolsik.url,
      title: Paths.Dubeolsik.ko,
      loadComponent: () => import('@pages/dubeolsik/dubeolsik'),
      data: page('두벌식'),
    },
  ],
  {
    layout: 'default',
    defaultPath: Paths.Yeomin.url,
    // pages: [''],
    menu: 'custom',
    showFooter: false,
  },
);
