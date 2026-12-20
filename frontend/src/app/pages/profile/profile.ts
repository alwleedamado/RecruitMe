import { Component, inject, OnInit, Signal, signal } from '@angular/core';
import { ApplicantService } from '@/app/pages/service/applicant.service';
import { EntityCard } from '@/app/core/components/entity-card';
import { CommonModule } from '@angular/common';
import { ButtonModule } from 'primeng/button';
import { ConfirmationService, MessageService } from 'primeng/api';
import { ActivatedRoute, Router } from '@angular/router';
import { EntityField } from '@/app/core/components/entity-field';
import { DialogService } from 'primeng/dynamicdialog';
import { DialogModule } from 'primeng/dialog';
import { ApplicantDto, SkillDto, WorkExperienceDto } from '@/app/models/applicant.model';
import { RequiresPermission } from '@/app/core/directives/requires-permission';
import { WorkExperienceForm } from '@/app/pages/applicant/work-experience-form';
import { AuthService } from '@/app/core/services/auth.service';
import { HrService } from '@/app/pages/service/hr.service';
import { HrModel } from '@/app/models/hr.model';
import { User } from '@/app/models/user.model';
import { SkillForm } from '../applicant/skill-form';
import { TagModule } from 'primeng/tag';
import { ApplicantXpCard } from '../applicant/ApplicantXpCard';

@Component({
    selector: 'app-profile',
    standalone: true,
    imports: [CommonModule, ButtonModule, DialogModule, EntityCard, EntityField, TagModule, ApplicantXpCard],
    providers: [ConfirmationService, MessageService, DialogService, ApplicantService, HrService],
    template: `
        @if (user && user()) {
            <div class="flex flex-col gap-6">
                <app-entity-card>
                    <div header class="flex justify-between">
                        <div class="gap-4">
                            <p-button icon="pi pi-arrow-left" class="mr-2" [rounded]="true" [outlined]="true" (click)="goBack()" />
                            <span>Profile</span>
                        </div>
                        <div class="flex gap-4">
                            <p-button label="Edit" severity="primary" (click)="edit()"></p-button>
                        </div>
                    </div>
                    <div class="grid grid-cols-12 gap-6">
                        <app-entity-field class="col-span-6" name="Full Name" [value]="user().fullName"></app-entity-field>
                        <app-entity-field class="col-span-6" name="Email" [value]="user().email"></app-entity-field>
                    </div>
                </app-entity-card>

                @if (userType() === 'applicant') {
                    <app-entity-card>
                        <app-applicant-xp-card [identityId]="this.user().id"/>
                    </app-entity-card>
                }
            </div>
        } @else {
            <div class="flex justify-center items-center">
                <span class="font-bold">No Data</span>
            </div>
        }
    `
})
export class Profile implements OnInit {
    private applicantService = inject(ApplicantService);
    private hrService = inject(HrService);

   
    private dialog = inject(DialogService);
    private router = inject(Router);
    private authService = inject(AuthService);

    protected userEntityId = signal(-1);
    protected applicant = signal<ApplicantDto | null>(null);
    protected employee = signal<HrModel | null>(null);
    protected userType = signal<'admin' | 'hr' | 'applicant' | null>(null);
    protected user?: Signal<User>;

    ngOnInit() {
        const roles = this.authService.currentRoles();
        const identityId = this.authService.id();
        this.user = this.authService.user;

        if (roles.find((v) => v == 'Admin')) {
            this.userType.set('admin');
        } else if (roles.find((v) => v == 'HR')) {
            this.userType.set('hr');
            this.hrService.getByIdentityId(identityId).subscribe((res) => this.employee.set(res));
        } else if (roles.find((v) => v == 'Applicant')) {
            this.userType.set('applicant');
        }
    }

    protected formatDate(dd: Date) {
        return dd.toLocaleString('ar-SD');
    }

    protected async goBack() {
        await this.router.navigate(['dashboard', 'applicants']);
    }


    edit() {}


}
