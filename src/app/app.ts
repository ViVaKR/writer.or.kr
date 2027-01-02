import { Component, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute, NavigationEnd, Router, RouterOutlet } from '@angular/router';
import MenuBar from './pages/menu-bar/menu-bar/menu-bar';
import { IconService } from '@core/services/ui/icon.service';
import { IOutletData } from '@core/interfaces/i-outlet-data';
import { DEFAULT_OUTLET_DATA } from '@core/constants/default-outlet-data.constants';
import { OutletEventService } from '@core/services/outlet-data/outlet-event.service';
import { MenuFooter } from '@layout/menu-footer/menu-footer';
import { UiUxService } from '@core/ui-ux.service';
import { LoaderService } from '@core/services/ui/loader.service';
import { filter, map } from 'rxjs';
import { MatIcon } from '@angular/material/icon';
import { MenuLoading } from '@layout/menu-loading/menu-loading';
@Component({
  selector: 'app-root',
  imports: [
    MatIcon,
    RouterOutlet,
    MenuBar,
    MenuFooter,
    MenuLoading
  ],
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App implements OnInit {

  outletData = signal<IOutletData>(DEFAULT_OUTLET_DATA);
  outletEvent = inject(OutletEventService);

  private route = inject(ActivatedRoute);
  private router = inject(Router);

  uiuxService = inject(UiUxService);
  iconService = inject(IconService);
  loader = inject(LoaderService);
  showbar = this.uiuxService.showbar;
  showleft = this.uiuxService.showleft;
  showfooter = this.uiuxService.showfooter;
  loading = this.loader.loading;

  constructor() {
    this.iconService.registerIcons();
  }
  ngOnInit(): void {
    this.router.events.pipe(
      filter((event) => event instanceof NavigationEnd),
      map(() => {
        let route = this.route.snapshot;
        while (route.firstChild) route = route.firstChild;
        return route.data;
      }),
    ).subscribe((data) => {

      const outlet = (data['outletData'] as IOutletData) ?? DEFAULT_OUTLET_DATA;
      const anim = outlet.animation ?? 'default';

      this.outletData.set(outlet);
      document.documentElement.dataset['routeAnim'] = anim;

      this.uiuxService.setShowbar(data['showBar'] ?? false);
      this.uiuxService.setRouteLeft(outlet.showLeft ?? true); // 의도 저장
      this.uiuxService.setFooter(outlet.showFooter ?? true);

    });
  }

  toggleMenu() {
    this.uiuxService.toggleLeft();
  }
}
