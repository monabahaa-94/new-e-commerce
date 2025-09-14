import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { CookieService } from 'ngx-cookie-service';

export const isloggedGuard: CanActivateFn = (route, state) => {
  //check token if it true----pass
  //check token if it false---stop
  const cookieService = inject(CookieService);
  const router = inject(Router);
  if (cookieService.get('token')) {
    //if user signin router.navigate(['/home']);
    return router.parseUrl('/home');
  } else {
    // return true;
    return true;
  }
};
