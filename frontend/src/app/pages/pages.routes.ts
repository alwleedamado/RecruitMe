import { Routes } from '@angular/router';
import { Empty } from './empty/empty';
import { HrList } from './hr/hr-list';
import { Applicants } from './applicant/applicants-list';
import { JobPostingsList } from './jobpostings/job-postings-list';
import { ApplicationList } from './applications/application-list';
import { HrDetails } from '@/app/pages/hr/hr-details';
import { JobPostingDetails } from '@/app/pages/jobpostings/job-postings-details';
import { ApplicantDetails } from '@/app/pages/applicant/applicant-details';
import { Dashboard } from '@/app/pages/dashboard/dashboard';
import { AuthGuard } from '@/app/core/gaurds/authGuard';
import { ApplicationDetails } from './applications/application-details';
import { Profile } from './profile/profile';

export default [
    { path: '', component: Dashboard },
    { path: 'hr', component: HrList },
    { path: 'hr-details/:id', component: HrDetails },
    { path: 'applicants', component: Applicants },
    { path: 'applicant-details/:id', component: ApplicantDetails },
    { path: 'applications', component: ApplicationList },
    { path: 'application-details/:id', component: ApplicationDetails },
    { path: 'job-postings', component: JobPostingsList },
    { path: 'job-postings-details/:id', component: JobPostingDetails },
    { path: 'profile', component: Profile },
    { path: 'empty', component: Empty },
    { path: '**', redirectTo: '/notfound' }
] as Routes;
