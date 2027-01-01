import { IMenuItem } from "@core/interfaces/i-menu-item";
import { NavKey, NavKeyType } from "@core/types/nav-key.type";
import { Icons } from "@shared/icon.constants";

export const getTitle = (key: NavKeyType, title?: string | null): string => `${title ? title : titles.get(key)}`;

export const titles: ReadonlyMap<string, string> = new Map([
  [NavKey.Dashboard, `요약`],
  [NavKey.List, `목록`],
  [NavKey.Create, `작성`],
  [NavKey.Update, `편집`],
  [NavKey.Read, `읽기`],
]);

export const customTitle = (group: string, key: NavKeyType): string | undefined =>
  (Paths as Record<string, IMenuItem>)[`${group}${key}`]?.ko;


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
    navKey: 'Dashboard' as NavKeyType,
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
    navKey: 'Dashboard' as NavKeyType,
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
    navKey: 'Dashboard' as NavKeyType,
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
    navKey: 'Dashboard' as NavKeyType,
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
    color: 'text-sky-600',
    tooltip: '혼자두기, 인공지능, 바둑 배우기, 바둑사활, 벗과의 대국 서비스',
  },

  BadukDashboard: {
    url: 'Dashboard',
    title: 'Dashboard',
    ko: '인공지능 바둑',
    en: 'Dashboard',
    navKey: 'Dashboard' as NavKeyType,
    icon: Icons.NaturePeople,
    color: 'text-red-600',
    tooltip: '인공지능과의 바둑두기 및 혼자 두기'
  },

  BadukRecords: {
    url: 'BadukRecords',
    title: 'My Records',
    ko: '나의 기보',
    en: 'Records',
    navKey: '' as NavKeyType,
    icon: Icons.NaturePeople,
    color: 'text-lime-600',
    tooltip: '저장된 나의 바둑기보 다시보기',
  },

  BadukLearn: {
    url: 'BadukLearn',
    title: 'Learn',
    ko: '바둑 배우기',
    en: 'Learn',
    navKey: '' as NavKeyType,
    icon: Icons.NaturePeople,
    color: 'text-lime-600',
    tooltip: '바둑 배우기',
  },
  BadukLifeAndDeath: {
    url: 'BadukLifeAndDeath',
    title: 'Life & Death',
    ko: '바둑 사활',
    en: 'LifeAndDeath',
    navKey: '' as NavKeyType,
    icon: Icons.NaturePeople,
    color: 'text-lime-600',
    tooltip: '바둑 사활문제 풀기',
  },
  BadukMatch: {
    url: 'BadukMatch',
    title: 'Match',
    ko: '벗과의 대국',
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
    navKey: 'Dashboard' as NavKeyType,
    icon: Icons.NaturePeople,
    color: 'text-lime-600',
    tooltip: 'Guide',
  },
  SinSebeol: {
    url: 'SinSebeol',
    title: '신 세벌식',
    ko: '신세벌식',
    en: 'SinSebeol',
    navKey: 'Dashboard' as NavKeyType,
    icon: Icons.NaturePeople,
    color: 'text-lime-600',
    tooltip: 'SinSebeol',
  },

  //#region  ACCOUNT
  Account: {
    url: 'Account',
    title: 'Account',
    ko: '도반',
    en: 'Account',
    navKey: 'Dashboard' as NavKeyType,
    icon: Icons.NaturePeople,
    color: 'text-lime-600',
    tooltip: '도반',
  },
  AccountDashboard: {
    url: 'AccountDashboard',
    title: 'Dashboard',
    ko: '도반요약',
    en: 'Dashboard',
    navKey: 'Dashboard' as NavKeyType,
    icon: Icons.NaturePeople,
    color: 'text-red-600/75',
    tooltip: '도반 목록 (관리자 전용)',
  },
  AccountList: {
    url: 'AccountList',
    title: 'List',
    ko: '도반목록',
    en: 'AccountList',
    navKey: 'List' as NavKeyType,
    icon: Icons.NaturePeople,
    color: 'text-red-600/75',
    tooltip: '도반 목록 (관리자 전용)',
  },
  AccountCreate: {
    url: 'AccountCreate',
    title: 'Create',
    ko: '도반생성',
    en: 'AccountCreate',
    navKey: 'Create' as NavKeyType,
    icon: Icons.NaturePeople,
    color: 'text-lime-600',
    tooltip: '도반 생성 (관리자 전용)',
  },
  AccountUpdate: {
    url: 'AccountUpdate',
    title: 'Update',
    ko: '도반수정',
    en: 'AccountUpdate',
    navKey: 'Update' as NavKeyType,
    icon: Icons.NaturePeople,
    color: 'text-lime-600',
    tooltip: '도반 수정 (관리자 전용)',
  },
  AccountRead: {
    url: 'AccountRead',
    title: 'Read',
    ko: '도반정보',
    en: 'Read',
    navKey: 'Read' as NavKeyType,
    icon: Icons.NaturePeople,
    color: 'text-lime-600',
    tooltip: '도반 정보 (관리자 전용)',
  },
  AccountSecurity: {
    url: 'AccountSecurity',
    title: 'Security',
    ko: '도반보안',
    en: 'Security',
    navKey: '' as NavKeyType,
    icon: Icons.NaturePeople,
    color: 'text-lime-600',
    tooltip: '도반 보안관리',
  },
  AccountChangePassword: {
    url: 'AccountChangePassword',
    title: 'Change Password',
    ko: '비밀번호 변경',
    en: 'Change Password',
    navKey: '' as NavKeyType,
    icon: Icons.NaturePeople,
    color: 'text-lime-600',
    tooltip: '도반의 비밀번호 변경'
  },
  AccountVerifyEmail: {
    url: 'AccountVerifyEmail',
    title: 'Verify Email',
    ko: '메일인증',
    en: 'Verify Email',
    navKey: '' as NavKeyType,
    icon: Icons.NaturePeople,
    color: 'text-lime-600',
    tooltip: '도반의 이메일 인가'
  }

  //#endregion
} as const satisfies Record<string, IMenuItem>;
