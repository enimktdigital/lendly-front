import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { firstValueFrom } from 'rxjs';
import { ApiClientService } from '../http/api-client.service';
import { AuthService } from './auth.service';

export const authGuard: CanActivateFn = async (_route, state) => {
  const authService = inject(AuthService);
  const apiClient = inject(ApiClientService);
  const router = inject(Router);

  await authService.waitUntilReady();
  if (!authService.user()) {
    return router.createUrlTree(['/login'], { queryParams: { returnUrl: state.url } });
  }

  try {
    await firstValueFrom(apiClient.loadCurrentUser());
    return true;
  } catch {
    apiClient.clearCurrentUser();
    await authService.logout();
    return router.createUrlTree(['/login'], { queryParams: { accessDenied: true } });
  }
};
