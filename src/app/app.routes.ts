import { Routes } from '@angular/router';
import { Paths } from '@data/menu-data';
import { subRoutes } from './app.routes.sub';
import Home from '@pages/home/home/home';
import { Help } from './help/help';

export const routes: Routes = [
  { path: '', redirectTo: Paths.Home.url, pathMatch: 'full' },
  { path: Paths.Home.url, component: Home },
  { path: Paths.Help.url, loadComponent: () => import('./help/help').then(m => m.Help) },

  { path: Paths.Taja.url, loadComponent: () => import('./typing/typing-practice/typing-practice').then(m => m.TypingPractice) },
  { path: 'taja/rain', loadComponent: () => import('./typing/rain/rain').then(m => m.Rain) },
  ...subRoutes,
  { path: '**', redirectTo: Paths.Home.url }
];
