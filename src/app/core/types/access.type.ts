export type AccessType = {

  // ─────────────────────────────────────────
  // 🔒 접근 제어 (실제 차단은 routeAccessGuard 가 담당)
  // ─────────────────────────────────────────
  disabled?: boolean;
  requiresAuth?: boolean;
  requiresEmailConfirmed?: boolean;
  roles?: string[];
  roleMatchMode?: 'any' | 'all'; // ✅ filterMenus에서 실제 처리됨

  // ─────────────────────────────────────────
  // 👁 UX 표시 제어 (메뉴에서만 숨김, 차단 아님)
  // ─────────────────────────────────────────
  hideWhen?: {
    emailConfirmed?: boolean;
    roles?: string[]; // ✅ hideWhen.roles도 처리됨
  };
}
