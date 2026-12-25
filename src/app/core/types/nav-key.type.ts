
export type NavKeyType = (typeof NavKey)[keyof typeof NavKey];
export const NavKey = {
  Dashboard: 'dashboard',
  List: 'list',
  Create: 'create',
  Update: 'update',
  Read: 'read',
} as const;
