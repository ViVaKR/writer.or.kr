import { IMenuItem } from "@core/interfaces/i-menu-item";
import { NavKey, NavKeyType } from "@core/types/nav-key.type";
import { Icons } from "@shared/icon.constants";

export const getTitle = (key: NavKeyType): string => titles.get(key) ?? '한붓';

export const titles: ReadonlyMap<string, string> = new Map([
  [NavKey.Dashboard, `요약 · ${NavKey.Dashboard.toUpperCase()}`],
  [NavKey.List, `목록 · ${NavKey.List.toUpperCase()}`],
  [NavKey.Create, `작성 · ${NavKey.Create.toUpperCase()}`],
  [NavKey.Update, `편집 · ${NavKey.Update.toUpperCase()}`],
  [NavKey.Read, `읽기 · ${NavKey.Read.toUpperCase()}`],
]);

export const Paths = {

  Home: {
    url: 'Home',
    title: 'Home',
    ko: '홈',
    en: 'Home',
    navKey: '' as NavKeyType,
    icon: Icons.NaturePeople,
    color: 'text-fuchsia-600',
    tooltip: '',
  },

  // 가판 신세벌식 P@
  Taja: {
    url: 'Taja',
    title: 'Taja',
    ko: '가판',
    en: 'Gapan',
    navKey: 'dashboard' as NavKeyType,
    icon: Icons.NaturePeople,
    color: 'text-fuchsia-600',
    tooltip: '가판(신 세벌식) 타자 연습장',
  },

  // 글
  Grove: {
    url: 'Grove',
    title: 'Grove',
    ko: '글숲',
    en: 'Grove',
    navKey: 'dashboard' as NavKeyType,
    icon: Icons.NaturePeople,
    color: 'text-lime-600',
    tooltip: '붓 끝에서 자라는 숲',
  },

  // 가판
  Gapan: {
    url: 'Gapan',
    title: 'Gapan',
    ko: '가판',
    en: 'Gapan',
    navKey: 'dashboard' as NavKeyType,
    icon: Icons.NaturePeople,
    color: 'text-lime-600',
    tooltip: '가판 신세벌 P2',
  },

  // 가판 여민 (신 세벌식 P2 수정 시험판)
  Yeomin: {
    url: 'Yeomin',
    title: 'Yeomin',
    ko: '여민',
    en: 'Yeomin',
    navKey: 'dashboard' as NavKeyType,
    icon: Icons.NaturePeople,
    color: 'text-amber-600',
    tooltip: '가판 여민',
  },

  // 가판 구궁 (천지인 키보드 시험판)
  Gugung: {
    url: 'Gugung',
    title: 'Gugung',
    ko: '구궁',
    en: 'Gugung',
    navKey: '' as NavKeyType,
    icon: Icons.NaturePeople,
    color: 'text-red-600',
    tooltip: '양손 3 * 3 자음 배열',
  },

  // 두벌식
  Dubeolsik: {
    url: 'Dubeolsik',
    title: 'Dubeolsik',
    ko: '두벌식',
    en: 'Dubeolsik',
    navKey: '' as NavKeyType,
    icon: Icons.NaturePeople,
    color: 'text-sky-600',
    tooltip: '두벌식 자판 배열',
  },

  // 바둑
  Baduk: {
    url: 'Baduk',
    title: 'Baduk',
    ko: '바둑',
    en: 'Baduk',
    navKey: '' as NavKeyType,
    icon: Icons.NaturePeople,
    color: 'text-lime-600',
    tooltip: '바둑',
  },
  BadukRecords: {
    url: 'BadukRecords',
    title: 'Records',
    ko: '기보',
    en: 'Records',
    navKey: '' as NavKeyType,
    icon: Icons.NaturePeople,
    color: 'text-lime-600',
    tooltip: '저장된 나의 바둑기보 다시보기',
  },

  BadukLearn: {
    url: 'BadukLearn',
    title: 'Learn',
    ko: '배우기',
    en: 'Learn',
    navKey: '' as NavKeyType,
    icon: Icons.NaturePeople,
    color: 'text-lime-600',
    tooltip: '바둑 배우기',
  },
  BadukLifeAndDeath: {
    url: 'BadukLifeAndDeath',
    title: 'Life & Death',
    ko: '사활',
    en: 'LifeAndDeath',
    navKey: '' as NavKeyType,
    icon: Icons.NaturePeople,
    color: 'text-lime-600',
    tooltip: '바둑사활',
  },
  BadukMatch: {
    url: 'BadukMatch',
    title: 'Match',
    ko: '대국',
    en: 'Baduk Match',
    navKey: '' as NavKeyType,
    icon: Icons.NaturePeople,
    color: 'text-lime-600',
    tooltip: '벗과의 대국',
  },

  // 가판
  Guide: {
    url: 'Guide',
    title: 'Guide',
    ko: '안내',
    en: 'Guide',
    navKey: 'dashboard' as NavKeyType,
    icon: Icons.NaturePeople,
    color: 'text-lime-600',
    tooltip: 'Guide',
  },
  SinSebeol: {
    url: 'SinSebeol',
    title: '신 세벌식',
    ko: '신세벌식',
    en: 'SinSebeol',
    navKey: 'dashboard' as NavKeyType,
    icon: Icons.NaturePeople,
    color: 'text-lime-600',
    tooltip: 'SinSebeol',
  },
} as const satisfies Record<string, IMenuItem>;
