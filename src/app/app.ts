import { Component, inject, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import MenuBar from './pages/menu-bar/menu-bar/menu-bar';
import FooterBar from './pages/footer-bar/footer-bar/footer-bar';
import { IconService } from '@core/services/ui/icon.service';
import { IOutletData } from '@core/interfaces/i-outlet-data';
import { DEFAULT_OUTLET_DATA } from '@core/constants/default-outlet-data.constants';
import { OutletEventService } from '@core/services/outlet-data/outlet-event.service';
import { MenuFooter } from '@layout/menu-footer/menu-footer';

@Component({
  selector: 'app-root',
  imports: [
    RouterOutlet,
    MenuBar,
    MenuFooter
  ],
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App {
  outletData = signal<IOutletData>(DEFAULT_OUTLET_DATA);
  outletEvent = inject(OutletEventService);

  protected readonly title = signal('Writer');
  iconService = inject(IconService);

  /**
   *
   */
  constructor() {
    this.iconService.registerIcons();

  }
}
