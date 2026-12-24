export const Role = {
  Admin: 'Admin',
  Writer: 'Writer',
  User: 'User',
} as const

// ── 역할 그룹 (라우트/메뉴 roleOverrides 에서 사용) ────────────
// 상위 역할은 하위 역할의 모든 권한을 포함한다는 원칙 반영
export const Roles = {
  /** 비로그인 포함 전체 공개 */
  Public: [],

  /** 로그인 일반 회원 이상 */
  User: [Role.User, Role.Writer, Role.Admin],

  /** 경전 편집 권한 이상 */
  Writer: [Role.Writer, Role.Admin],

  /** 최고 관리자 전용 */
  Admin: [Role.Admin],
} as const;
