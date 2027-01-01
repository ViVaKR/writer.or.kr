import { Roles } from "@core/constants/role.constants";
import { page, pageRoute } from "@core/constants/route.constants";
import { IRouteData } from "@core/interfaces/i-route-data";
import { getTitle, Paths } from "@data/menu-data";
import { buildStandardRoutes } from "@pages/route.factor";
import { Icons } from "@shared/icon.constants";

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
        { id: 1, ...Paths.SinSebeol },
        { id: 2, ...Paths.Gugung },
        { id: 3, ...Paths.Dubeolsik }
      ],
    },
  ],
  [
    // 여민
    {
      ...pageRoute(Paths.Yeomin, () => import('@pages/yeomin/yeomin/yeomin')),
      data: {
        ...page(Paths.Yeomin),
        keyLayout: 'yeomin',
        roles: Roles.Public
      } satisfies IRouteData,
    },
    // 신세벌
    {
      ...pageRoute(Paths.SinSebeol, () => import('@pages/sin-sebeol/sin-sebeol/sin-sebeol')),
      data: { ...page(Paths.SinSebeol), keyLayout: 'p2' } satisfies IRouteData,
    },
    // 구궁 (천지인 개선판)
    pageRoute(Paths.Gugung, () => import('@pages/gugung/gugung/gugung')),
    // 두벌식
    pageRoute(Paths.Dubeolsik, () => import('@pages/dubeolsik/dubeolsik')),
  ],
  {
    menu: 'custom', // 기본 제공 카테고리 숨김, (auto, both)
    layout: 'default',
    defaultPath: Paths.Yeomin.url,
    pages: ['Dashboard'],
    showFooter: true,
  },
);


/*
| **내 기보** | `records` (또는 `my-games`) | `RecordsComponent` | 바둑 기보는 보통 **SGF / Game record**라고 합니다. 향후 '남의 기보/프로 기보'와 분리할 계획이 있다면 `my-records`나 `records/my`로 확장하기 좋습니다. |
| **바둑 배우기** | `learn` | `LearnComponent` | `tutorial`보다 포괄적이고, 입문·정석·포석 강좌까지 모두 담기 좋은 표준 라우트명입니다. |
| **사활 문제** | `life-and-death` (또는 `tsumego`) | `LifeAndDeathComponent` | 앞서 이야기하신 대로 한국식 영문 표기 원칙을 지키신다면 `life-and-death`가 가장 직관적이고, 짧게 가고 싶다면 `tsumego`나 `puzzles`도 무난합니다. |
| **벗과의 대국** (추천) | `play` (또는 `match`) | `MatchComponent` | 아래 비교 참고! |

*/
