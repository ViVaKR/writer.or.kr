import { IRouteData } from "@core/interfaces/i-route-data";

export const page = (title: string): IRouteData => ({
  showBar: true,
  outletData: { layout: 'default', title },
});
