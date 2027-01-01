
export type NavKeyType = (typeof NavKey)[keyof typeof NavKey];
export const NavKey = {
  Dashboard: 'Dashboard',
  List: 'List',
  Create: 'Create',
  Update: 'Update',
  Read: 'Read',
} as const;
