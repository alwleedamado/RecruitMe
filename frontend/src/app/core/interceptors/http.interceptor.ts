import { HttpErrorResponse, HttpEventType, HttpHandlerFn, HttpRequest } from '@angular/common/http';
import { inject } from '@angular/core';
import { AuthService } from '../services/auth.service';
import { catchError, of } from 'rxjs';
import { Router } from '@angular/router';

export function authInterceptor(req: HttpRequest<unknown>, next: HttpHandlerFn) {
    const authSErvice = inject(AuthService);
    const router = inject(Router);
    const token = authSErvice.getToken();
    const authRequest = req.clone({
        headers: req.headers.append('Authorization', `Bearer ${token}`)
    });
    return next(authRequest).pipe(
        catchError((err: HttpErrorResponse) => {
            if (err.status == 401) router.navigate(['auth', 'login']);
            return of();
        })
    );
}
