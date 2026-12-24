import { inject, Signal } from "@angular/core";
import { ROUTER_OUTLET_DATA } from "@angular/router";
import { IOutletData } from "@core/interfaces/i-outlet-data";

export const DEFAULT_OUTLET_DATA: IOutletData = {
  layout: 'default',
  showHeader: true,
  showFooter: true,
  showLeft: true
};

/**
 * 사용법:
 *   outletData = injectOutletData();
 *   * 템플릿에서: outletData().layout *
 *   * 템플릿에서: outletData().title *
 */
export function injectOutletData(): Signal<IOutletData> {
  return inject(ROUTER_OUTLET_DATA) as Signal<IOutletData>;
}
