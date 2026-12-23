import { Routes } from "@angular/router";
import { Paths } from "@data/menu-data";

export const subRoutes: Routes = [
  { path: 'help', loadComponent: () => import('./help/help').then(x => x.Help) }
    {
        path: Paths.CheonJiIn.url,
        loadChildren: () => import('@pages/cheon-ji-in/cheon-ji-in.routes')
    },
] as Routes;
