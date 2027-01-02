import { pageRoute } from "@core/constants/route.constants";
import { IOutletData } from "@core/interfaces/i-outlet-data";
import { getTitle, Paths } from "@data/menu-data";
import { buildStandardRoutes } from "@pages/route.factor";

const slide: Partial<IOutletData> = {
  animation: 'slide',
  showLeft: true,
  showHeader: true,
  showFooter: true,
  // textColor: "text-amber-600",
  // "title": "제목변경"
};

export default buildStandardRoutes(
  [Paths.Baduk.url],
  getTitle,
  () => [
    {
      id: 'baduk',
      title: '바둑',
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
    pageRoute(Paths.BadukDashboard, () => import('@pages/baduk/baduk-dashboard/baduk-dashboard')),

    pageRoute(Paths.BadukRecords,
      () => import('@pages/baduk/baduk-records/baduk-records'),
      slide),

    pageRoute(Paths.BadukLearn, () => import('@pages/baduk/baduk-learn/baduk-learn')),

    pageRoute(Paths.BadukLifeAndDeath,
      () => import('@pages/baduk/baduk-life-and-death/baduk-life-and-death')),

    pageRoute(Paths.BadukMatch, () => import('@pages/baduk/baduk-match/baduk-match')),
  ],
  {
    menu: 'custom',
    layout: 'default',
    defaultPath: 'Dashboard',
    showHeader: true,
    showBar: true,
    showFooter: true,
  },
);
