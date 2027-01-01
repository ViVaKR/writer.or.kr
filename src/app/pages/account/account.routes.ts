import { pageRoute } from '@core/constants/route.constants';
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
      expanded: true,
      children: () => [
        { id: 0, ...Paths.AccountDashboard, url: 'Dashboard', },
        { id: 1, ...Paths.AccountList, url: 'List', },
        { id: 2, ...Paths.AccountCreate, url: 'Create' },
        { id: 3, ...Paths.AccountRead, url: 'Read' },
      ],
    },
    {
      id: 'security',
      title: '인가(印可)',
      children: () => [
        { id: 0, ...Paths.AccountSecurity, },
        { id: 1, ...Paths.AccountVerifyEmail, },
        { id: 2, ...Paths.AccountChangePassword, },
      ],
    },
    {
      id: 'role',
      title: '계위(階位)',
      children: () => [
        { id: 0, ...Paths.AccountRoles },
        { id: 1, ...Paths.AccountRoleCreate },
      ]
    },
    {
      id: 'nirvana',
      title: '피안(彼岸)',
      children: () => [
        { id: 0, ...Paths.AccountNirvana, },
      ]

    },
  ],
  [
    pageRoute(Paths.AccountSecurity, () => import('@pages/account/account-security/account-security')),
    pageRoute(Paths.AccountChangePassword, () => import('@pages/account/account-change-password/account-change-password')),
    pageRoute(Paths.AccountVerifyEmail, () => import('@pages/account/account-verify-email/account-verify-email')),
    pageRoute(Paths.AccountRoles, () => import('@pages/account/account-roles/account-roles')),
    pageRoute(Paths.AccountRoleCreate, () => import('@pages/account/account-role-create/account-role-create')),
    pageRoute(Paths.AccountNirvana, () => import('@pages/account/account-nirvana/account-nirvana'))
  ],
  // 4. - 라우트 옵션 (route-outlet), IRouteOptions *
  {
    menu: 'custom',
    layout: 'default',
    defaultPath: 'Dashboard',
    showFooter: true
  }
);
