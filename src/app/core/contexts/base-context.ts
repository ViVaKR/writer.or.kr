import { inject, computed } from '@angular/core';
import { injectOutletData } from '@core/constants/default-outlet-data.constants';
import { MenuDataService } from '@core/services/menu/menu-data.service';
import { OutletEventService } from '@core/services/outlet-data/outlet-event.service';

export function injectBaseContext() {

  const menuService = inject(MenuDataService);
  const outletEvent = inject(OutletEventService);
  const outletData = injectOutletData(); // 기존 함수 호출

  const outletTitle = computed(() => outletData()?.title ?? '');
  const outletTextColor = computed(() => outletData()?.textColor ?? 'text-slate-600');

  return {
    menuService,
    outletEvent,
    outletData,
    outletTitle,
    outletTextColor,
  };
}
