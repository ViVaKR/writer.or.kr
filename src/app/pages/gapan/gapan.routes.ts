import { IOutletData } from "@core/interfaces/i-outlet-data";
import { getTitle, Paths } from "@data/menu-data";
import { buildStandardRoutes } from "@pages/route.factor";
import { Icons } from "@shared/icon.constants";
export default buildStandardRoutes(
  [Paths.Gapan.url],
  getTitle, // 제목
  () => [
    {
      id: 'gapan',
      title: '가판',
      icon: Icons.Prayer,
      children: () => [
        { id: 0, ...Paths.Yeomin },
        { id: 1, ...Paths.Gugung },
        { id: 2, ...Paths.Dubeolsik }
      ]

    }
  ],
  [
    {
      path: Paths.Yeomin.url,

      loadComponent: () => import('@pages/yeomin/yeomin/yeomin'),
      data: {
        showBar: true,
        menuGroupKeys: [Paths.Gapan.url],
        outletData: {
          layout: 'default',
          title: '여민'
        } satisfies IOutletData
      }
    },
    {
      path: Paths.Gugung.url,
      title: Paths.Gugung.ko,
      loadComponent: () => import('@pages/gugung/gugung/gugung'),
      data: {
        showBar: true,
        menuGroupKeys: [Paths.Gapan.url],
        outletData: {
          layout: 'default',
          title: '구궁'
        } satisfies IOutletData
      }
    },
    {
      path: Paths.Dubeolsik.url,
      title: Paths.Dubeolsik.ko,
      loadComponent: () => import('@pages/dubeolsik/dubeolsik'),
      data: {
        showBar: true,
        menuGroupKeys: [Paths.Gapan.url],
        outletData: {
          layout: 'default',
          title: '두벌식'
        } satisfies IOutletData
      }
    },

  ],
  {
    layout: 'default',
    defaultPath: 'dashboard',
    showHeader: true,
    showLeft: true,
    showFooter: false,
    showBar: true,
    showBarOverrides: {},
    disabledOverrides: {
      dashboard: false,
      list: true,
      create: true,
      update: true,
      read: true,

    }
  }
);
