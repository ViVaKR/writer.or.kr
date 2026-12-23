import { Routes } from "@angular/router";
import { Paths } from "@data/menu-data";

export const subRoutes: Routes = [
  { path: 'help', loadComponent: () => import('./help/help').then(x => x.Help) }
] as Routes;
