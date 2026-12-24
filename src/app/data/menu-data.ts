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
    en: 'Home',
    navKey: '' as NavKeyType,
    icon: Icons.NaturePeople,
    tooltip: '',
  },

  // 가판 신세벌식 P@
  Taja: {
    url: 'Taja',
    title: 'Taja',
    ko: '가판',
    en: 'Gapan',
    tooltip: '가판(신 세벌식) 타자 연습장',
  },

  // 가판 구궁
  CheonJiIn: {
    url: 'CheonJiIn',
    title: 'CheonJiIn',
    ko: '천지인',
    en: 'CheonJiIn Typing Practice',
    navKey: '' as NavKeyType,
    icon: Icons.NaturePeople,
    tooltip: '가판 천지인 타자 연습장 ',
  },

  Help: {
    url: 'Help',
    title: 'Help',
    ko: '도움말',
    en: 'Help',
    tooltip: '사이트 이용 안내',
  },
  Yeomin: {
    url: 'Yeomin',
    title: 'Yeomin',
    ko: '여민',
    en: 'Yeomin',
    navKey: '' as NavKeyType,
    icon: Icons.NaturePeople,
    tooltip: '가판 여민',
  },
    Text: {
        url: 'Text',
        title: 'Text',
        ko: '',
        en: 'Text',
        navKey: '' as NavKeyType,
        icon: Icons.NaturePeople,
        tooltip: '',
    },
} as const satisfies Record<string, IMenuItem>;
