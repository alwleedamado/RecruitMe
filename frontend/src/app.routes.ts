import { Routes } from '@angular/router';
import { AppLayout } from './app/layout/component/app.layout';
import { Dashboard } from './app/pages/dashboard/dashboard';
import { Landing } from './app/pages/landing/landing';
import { Notfound } from './app/pages/notfound/notfound';
import { AuthGuard } from './app/core/gaurds/authGuard';
import { Index } from './app/pages/landing/components/index';
import { JobDetails } from './app/pages/landing/components/job-details';

export const appRoutes: Routes = [
    {
        path: '',
        component: Landing,
        children: [
            { path: '', component: Index },
            { path: ':id', component: JobDetails }
        ]
    },
    {
        path: 'dashboard',
        component: AppLayout,
        canActivate: [AuthGuard],

        children: [{ path: '', loadChildren: () => import('./app/pages/pages.routes') }]
    },
    { path: 'notfound', component: Notfound },
    { path: 'auth', loadChildren: () => import('./app/pages/auth/auth.routes') },
    { path: '**', redirectTo: '/notfound' }
];
