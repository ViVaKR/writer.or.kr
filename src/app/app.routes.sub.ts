import { Routes } from "@angular/router";
import { Paths } from "@data/menu-data";

export const subRoutes: Routes = [
  { path: Paths.CheonJiIn.url, loadChildren: () => import('@pages/cheon-ji-in/cheon-ji-in.routes') },
    {
        path: Paths.Yeomin.url,
        loadChildren: () => import('@pages/yeomin/yeomin.routes')
    },
] as Routes;
