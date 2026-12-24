import { CanActivateFn } from '@angular/router';

export const routeAccessGuard: CanActivateFn = (route, state) => {
  return true;
};
