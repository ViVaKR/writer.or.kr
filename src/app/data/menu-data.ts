import { IMenuItem } from "@core/interfaces/i-menu-item";
import { NavKey, NavKeyType } from "@core/types/nav-key.type";
import { Icons } from "@shared/icon.constants";

export const getTitle = (key: NavKeyType): string => titles.get(key) ?? 'BM';

export const titles: ReadonlyMap<string, string> = new Map([
  [NavKey.Home, `홈 · ${NavKey.Home.toUpperCase()}`],
  [NavKey.List, `목록 · ${NavKey.List.toUpperCase()}`],
  [NavKey.Create, `작성 · ${NavKey.Create.toUpperCase()}`],
  [NavKey.Update, `편집 · ${NavKey.Update.toUpperCase()}`],
  [NavKey.Read, `상세 · ${NavKey.Read.toUpperCase()}`],
]);

export const Paths = {
  Home: {
    url: 'Home',
    title: 'Home',
    ko: '홈',
    hj: '大門',
    en: 'Home',
    navKey: '' as NavKeyType,
    icon: Icons.NaturePeople,
    tooltip: '',
  },

  // 가판 타자 연습장
  Taja: {
    url: 'taja',
    title: 'Taja',
    ko: '타자연습',
    hj: '打字練習',
    en: 'Typing Practice',
    tooltip: '가판(신 세벌식) 타자 연습',
  },
    CheonJiIn: {
        url: 'CheonJiIn',
        title: 'CheonJiIn',
        ko: '',
        hj: '',
        en: 'CheonJiIn',
        sa: '',
        pi: '',
        navKey: '' as NavKeyType,
        icon: Icons.NaturePeople,
        tooltip: '',
    },
} as const satisfies Record<string, IMenuItem>;
