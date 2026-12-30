import { Routes } from '@angular/router';
import { Paths } from '@data/menu-data';
import { subRoutes } from './app.routes.sub';
import Home from '@pages/home/home/home';

export const routes: Routes = [
  { path: '', redirectTo: Paths.Home.url, pathMatch: 'full' },
  { path: Paths.Home.url, component: Home },
  {
    path: 'taja/rain', loadComponent: () => import('./pages/rain/rain')
      .then(m => m.Rain)
  },
  ...subRoutes,
  { path: 'taja', redirectTo: Paths.Taja.url, pathMatch: 'full' },
  { path: '**', redirectTo: Paths.Home.url }
];
