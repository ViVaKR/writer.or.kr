import { Routes } from "@angular/router";
import { Paths } from "@data/menu-data";

export const subRoutes: Routes = [
    {
        path: Paths.Grove.url,
        loadChildren: () => import('@pages/grove/grove.routes')
    },
    {
        path: Paths.Yeomin.url,
        loadChildren: () => import('@pages/yeomin/yeomin.routes')
    },
    {
        path: Paths.Gapan.url,
        loadChildren: () => import('@pages/gapan/gapan.routes')
    },
] as Routes;
