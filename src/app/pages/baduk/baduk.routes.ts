import { pageRoute } from "@core/constants/route.constants";
import { IOutletData } from "@core/interfaces/i-outlet-data";
import { getTitle, Paths } from "@data/menu-data";
import { buildStandardRoutes } from "@pages/route.factor";

const outletPresets = {
  // 0: 인공지능 바둑 — 기본 전환
  dashboard: {
    animation: 'slide',
    layout: 'default',
    showLeft: true,
    showHeader: true,
    showFooter: true,
    meta: {
      description: '인공지능 바둑 대국 및 형세 분석 대시보드',
      keywords: '바둑, 인공지능, 형세판단, 대시보드',
    },
  } satisfies Partial<IOutletData>,

  // 1: 나의 기보 — 좌우 슬라이드
  records: {
    animation: 'slide',
    layout: 'default',
    showLeft: true,
    showHeader: true,
    showFooter: true,
    meta: {
      description: '나의 바둑 기보 목록 및 SGF 관리',
      keywords: '바둑, 기보, SGF, 복기',
    },
  } satisfies Partial<IOutletData>,

  // 2: 바둑 배우기 — 부드러운 페이드
  learn: {
    animation: 'fade',
    layout: 'default',
    showLeft: true,
    showHeader: true,
    showFooter: true,
    meta: {
      description: '바둑 규칙, 정석, 행마 입문 학습',
      keywords: '바둑 배우기, 입문, 정석, 행마',
    },
  } satisfies Partial<IOutletData>,

  // 3: 바둑 사활 — 집중 줌
  lifeAndDeath: {
    animation: 'zoom',
    layout: 'default',
    showLeft: true,
    showHeader: true,
    showFooter: true,
    meta: {
      description: '바둑 사활 문제 풀이 및 수읽기 훈련',
      keywords: '바둑 사활, 문제, 수읽기, 묘수',
    },
  } satisfies Partial<IOutletData>,

  // 4: 벗과의 대국 — 대국 몰입용 무애니메이션
  match: {
    animation: 'none',
    layout: 'default',
    showLeft: true,
    showHeader: true,
    showFooter: true,
    meta: {
      description: '벗과의 실시간 바둑 대국',
      keywords: '바둑 대국, 온라인 대국, 친구 대국',
    },
  } satisfies Partial<IOutletData>,
} as const satisfies Record<string, Partial<IOutletData>>;

// const slideRecords: Partial<IOutletData> = {
//   animation: 'slide',
//   layout: 'default',
//   showLeft: true,
//   showHeader: true,
//   showFooter: true,
//   meta: {
//     description: '나의 바둑 기보 목록',
//     keywords: '바둑, 기보, SGF',
//   },
// };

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
    pageRoute(Paths.BadukDashboard,
      () => import('@pages/baduk/baduk-dashboard/baduk-dashboard'),
      outletPresets.dashboard),

    pageRoute(Paths.BadukRecords,
      () => import('@pages/baduk/baduk-records/baduk-records'),
      outletPresets.records),

    pageRoute(Paths.BadukLearn,
      () => import('@pages/baduk/baduk-learn/baduk-learn'),
      outletPresets.learn
    ),

    pageRoute(Paths.BadukLifeAndDeath,
      () => import('@pages/baduk/baduk-life-and-death/baduk-life-and-death'),
      outletPresets.lifeAndDeath
    ),

    pageRoute(Paths.BadukMatch, () => import('@pages/baduk/baduk-match/baduk-match'),
      outletPresets.match
    ),
  ],
  {
    menu: 'custom',
    layout: 'default',
    defaultPath: 'Dashboard',
    showHeader: true,
    showBar: true,
    showFooter: true,
    outletOverrides: {
      Dashboard: outletPresets.dashboard
    }
  },
);
