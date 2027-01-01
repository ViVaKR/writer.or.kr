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
    {
        path: Paths.Gugung.url,
        loadChildren: () => import('@pages/gugung/gugung.routes')
    },
    {
        path: Paths.Baduk.url,
        loadChildren: () => import('@pages/baduk/baduk.routes')
    },
    {
        path: Paths.Guide.url,
        loadChildren: () => import('@pages/guide/guide.routes')
    },
    {
        path: Paths.SinSebeol.url,
        loadChildren: () => import('@pages/sin-sebeol/sin-sebeol.routes')
    },
    {
        path: Paths.Account.url,
        loadChildren: () => import('@pages/account/account.routes')
    },
] as Routes;
