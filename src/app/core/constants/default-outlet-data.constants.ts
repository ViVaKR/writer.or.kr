import { computed, inject, Signal } from "@angular/core";
import { ROUTER_OUTLET_DATA } from "@angular/router";
import { IOutletData } from "@core/interfaces/i-outlet-data";
import { Icons } from "@shared/icon.constants";

export const DEFAULT_OUTLET_DATA: IOutletData = {
  layout: 'default',
  animation: 'fade',
  title: '한붓',
  icon: Icons.NaturePeople,
  textColor: 'text-slate-600',
  showHeader: true,
  showFooter: true,
  showLeft: true,
  meta: {
    description: '',
    keywords: '',
  }
};

/**
 * 사용법:
 *   outletData = injectOutletData();
 *   * 템플릿에서: outletData().layout *
 *   * 템플릿에서: outletData().title *
 */


export function injectOutletData(): Signal<IOutletData> {
  const outlet = inject(ROUTER_OUTLET_DATA, { optional: true }) as
    | Signal<Partial<IOutletData> | undefined>
    | undefined;

  return computed(() => ({
    ...DEFAULT_OUTLET_DATA,
    ...(outlet?.() ?? {}),
    meta: {
      ...DEFAULT_OUTLET_DATA.meta,
      ...(outlet?.()?.meta ?? {}),
    },
  }));
}


// export function injectOutletData(): Signal<IOutletData> {
//   return inject(ROUTER_OUTLET_DATA) as Signal<IOutletData>;
// }
