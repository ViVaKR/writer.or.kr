import { page } from "@core/constants/route.constants";
import { IOutletData } from "@core/interfaces/i-outlet-data";
import { IRouteData } from "@core/interfaces/i-route-data";
import { getTitle, Paths } from "@data/menu-data";
import { buildStandardRoutes } from "@pages/route.factor";
import { Icons } from "@shared/icon.constants";
export default buildStandardRoutes(
  [Paths.Baduk.url],
  getTitle,
  () => [
    {
      id: 'baduk',
      title: '바둑',
      icon: Icons.EditNote,
      children: () => [
        { id: 0, ...Paths.BadukDashboard }, // 인공지능 바둑
        { id: 1, ...Paths.BadukRecords }, // 나의 기보
        { id: 2, ...Paths.BadukLearn }, // 바둑 배우기
        { id: 3, ...Paths.BadukLifeAndDeath }, // 바둑 사활
        { id: 4, ...Paths.BadukMatch }, // 벗과의 대국
      ]
    }
  ],
  [
    {
      path: Paths.BadukDashboard.url,
      title: Paths.BadukDashboard.title,
      loadComponent: () => import('@pages/baduk/baduk-dashboard/baduk-dashboard'),
      data: {
        ...page('인공지능 바둑'),
        outletData: {
          layout: 'default',
          title: Paths.BadukDashboard.title,
          textColor: Paths.BadukDashboard.color,
          showLeft: true,
          showHeader: true,
          showFooter: true
        } satisfies IOutletData,
      } satisfies IRouteData
    },
    {
      path: Paths.BadukRecords.url,
      title: Paths.BadukRecords.title,
      loadComponent: () => import('@pages/baduk/baduk-records/baduk-records'),
      data: {
        ...page(Paths.BadukRecords.ko),
        outletData: {
          layout: 'default',
          title: Paths.BadukRecords.title,
          textColor: Paths.BadukRecords.color,
          showLeft: true,
          animation: 'slide',
          showHeader: true,
          showFooter: true
        } satisfies IOutletData,
      } satisfies IRouteData
    },
    {
      path: Paths.BadukLearn.url,
      title: Paths.BadukLearn.title,
      loadComponent: () => import('@pages/baduk/baduk-learn/baduk-learn'),
      data: {
        ...page(Paths.BadukLearn.ko),
        outletData: {
          layout: 'default',
          title: Paths.BadukLearn.title,
          textColor: Paths.BadukLearn.color,
          showLeft: true,
          animation: 'slide',
          showHeader: true,
          showFooter: true
        } satisfies IOutletData,
      } satisfies IRouteData
    },
    {
      path: Paths.BadukLifeAndDeath.url,
      title: Paths.BadukLifeAndDeath.title,
      loadComponent: () => import('@pages/baduk/baduk-life-and-death/baduk-life-and-death'),
      data: {
        ...page(Paths.BadukLifeAndDeath.ko),
        outletData: {
          layout: 'default',
          title: Paths.BadukLifeAndDeath.title,
          textColor: Paths.BadukLifeAndDeath.color,
          showLeft: true,
          animation: 'slide',
          showHeader: true,
          showFooter: true
        } satisfies IOutletData,
      } satisfies IRouteData
    },
    {
      path: Paths.BadukMatch.url,
      title: Paths.BadukMatch.title,
      loadComponent: () => import('@pages/baduk/baduk-match/baduk-match'),
      data: {
        ...page(Paths.BadukMatch.ko),
        outletData: {
          layout: 'default',
          title: Paths.BadukMatch.title,
          textColor: Paths.BadukMatch.color,
          showLeft: true,
          animation: 'slide',
          showHeader: true,
          showFooter: true
        } satisfies IOutletData,
      } satisfies IRouteData
    },
  ],
  {
    menu: 'custom',
    layout: 'default',
    defaultPath: 'Dashboard',
    showHeader: true,
    showBar: true,
    showFooter: true,
    pages: ['Dashboard'],
  },

);
