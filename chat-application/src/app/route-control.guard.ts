import { CanActivateFn } from '@angular/router';

export const routeControlGuard: CanActivateFn = (route, state) => {
  return true;
};
