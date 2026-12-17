import { IMenuItem } from "@core/interfaces/i-menu-config";
import { Icons } from "@shared/icon.constants";

export type NavKeyType = (typeof NavKey)[keyof typeof NavKey];

export const NavKey = {
  Home: 'home',
  List: 'list',
  Create: 'create',
  Update: 'update',
  Read: 'read',
} as const;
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
    hj: '',
    en: 'Home',
    navKey: '' as NavKeyType,
    icon: Icons.NaturePeople,
    tooltip: '',
  },
  Taja: {
    url: 'taja',
    title: 'Taja',
    ko: '타자',
    hj: '打字',
    en: 'Typing',
    tooltip: '신세벌식 P2 타자 연습',
  },
  MyNotes: {
    url: 'my-notes',
    title: 'MyNotes',
    ko: '',
    hj: '',
    en: 'MyNotes',
    tooltip: '',
  },
  MenuBar: {
    url: 'menu-bar',
    title: 'MenuBar',
    ko: '',
    hj: '',
    en: 'MenuBar',
    tooltip: '',
  },
  FooterBar: {
    url: 'footer-bar',
    title: 'FooterBar',
    ko: '',
    hj: '',
    en: 'FooterBar',
    tooltip: '',
  },
} as const satisfies Record<string, IMenuItem>;
