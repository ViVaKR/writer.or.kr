
export type NavKeyType = (typeof NavKey)[keyof typeof NavKey];
export const NavKey = {
  Home: 'home',
  List: 'list',
  Create: 'create',
  Update: 'update',
  Read: 'read',
} as const;
