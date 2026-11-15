import { AuthService } from '@/app/core/services/auth.service';
import { inject } from '@angular/core';
import { ActivatedRouteSnapshot, RouterStateSnapshot, Router, CanActivateFn } from '@angular/router';

export const AuthGuard: CanActivateFn = (route: ActivatedRouteSnapshot, state: RouterStateSnapshot) => {
    const authService = inject(AuthService);
    const router = inject(Router);

    console.log("URL", router.url)
    if (authService.isAuthenticated()) {
        return true;
    }
    return router.createUrlTree([`/auth/login`]);
};
