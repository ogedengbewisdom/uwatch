import { HttpInterceptorFn } from '@angular/common/http';
import { AuthService } from '../../authentication/services/auth-service';
import { inject } from '@angular/core';
import { catchError, finalize, switchMap, take, throwError } from 'rxjs';
import { ErrorService } from '../services/error-service';
import { StateService } from '../services/state-service';

export const authInterceptorInterceptor: HttpInterceptorFn = (req, next) => {

  const authService = inject(AuthService);  
  const errorService = inject(ErrorService);
  const stateService = inject(StateService);
  if (!authService.isLoggedIn()) {
    return next(req);
  };

  return authService.currentUser$.pipe(take(1), switchMap((user) => {
    // if (!user) {
    //   return next(req);
    // }

    const modifiedRequest = req.clone({
      setHeaders: {
        "Authorization": `Bearer ${user?.email}`,
        "X-User-Email": `${user?.email}`
      }
    });
    stateService.showLoader();
    return next(modifiedRequest).pipe(catchError((error) => {
      return throwError(() => errorService.handleError(error));
    }), finalize(() => stateService.hideLoader()));
  }))
};
