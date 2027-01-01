import { IOutletData } from '@core/interfaces/i-outlet-data';
import { IRouteData } from '@core/interfaces/i-route-data';
import { getTitle, Paths } from '@data/menu-data';
import { buildStandardRoutes } from '@pages/route.factor';
import { Icons } from '@shared/icon.constants';

export default buildStandardRoutes(
  [Paths.Account.url],
  getTitle,
  () => [
    {
      id: 'account',
      title: '도반(道伴)',
      icon: Icons.Prayer,
      expanded: true,
      children: () => [
        { id: 0, ...Paths.AccountDashboard, url: 'Dashboard', },
        {
          id: 1, ...Paths.AccountList,
          url: 'List',
          data: {
            outletData: {
              textColor: Paths.Account.color,
              showLeft: false,
              animation: 'slide',
              showHeader: true,
              showFooter: true
            } satisfies IOutletData,
          } satisfies IRouteData
        },
        {
          id: 2,
          ...Paths.AccountCreate, url: 'Create'
        },
        { id: 3, ...Paths.AccountRead, url: 'Read' },
      ],
    },
    {
      id: 'security',
      title: '인가(印可)',
      icon: Icons.NaturePeople,
      children: () => [
        { id: 0, ...Paths.AccountSecurity, access: { requiresAuth: true } },
        {
          id: 1,
          ...Paths.AccountVerifyEmail,
          access: {
            requiresAuth: true,
            hideWhen: {
              emailConfirmed: true,
            },
          },
        },
        { id: 2, ...Paths.AccountChangePassword, access: { requiresAuth: true } },
      ],
    },
    {
      id: 'roles',
      title: '계위(階位)',
      icon: Icons.NaturePeople,
      access: {
        roles: ['Admin']
      },
      // children: () => [
      //   {
      //     id: 1,
      //     ...Paths.AccountRole,
      //     access: {
      //       requiresAuth: true,
      //       roles: ['Admin']
      //     },
      //   },
      //   {
      //     id: 2,
      //     ...Paths.AccountRoleKarma,
      //     access: {
      //       requiresAuth: true,
      //       roles: ['Admin']
      //     },
      //   },
      // ],
    },
    {
      id: 'nirvana',
      title: '피안(彼岸)',
      // children: () => [{ id: 0, ...Paths.Nirvana, access: { requiresAuth: true } }],
    },
  ],
  [
  ],
  // 4. - 라우트 옵션 (route-outlet), IRouteOptions *
  {
    menu: 'custom',
    layout: 'default',
    defaultPath: 'Dashboard',
    pages: [
      'Dashboard',
      'List',
      'Create',
      'Read',
    ],
    disabledOverrides: {
    },
    showFooter: true
  }
);
