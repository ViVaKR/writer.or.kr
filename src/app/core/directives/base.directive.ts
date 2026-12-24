import { Directive, inject } from '@angular/core';
import { injectOutletData } from '@core/constants/default-outlet-data.constants';
import { MenuDataService } from '@core/services/menu/menu-data.service';
@Directive({
  selector: '[BaseDirective]',
})
export class BaseDirective {
  public outletData = injectOutletData();
  public menuService = inject(MenuDataService);
}
