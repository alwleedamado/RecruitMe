import { Component, inject, OnInit, signal } from '@angular/core';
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
import { ApplicantXpCard } from './ApplicantXpCard';

@Component({
    selector: 'app-applicant-details',
    standalone: true,
    imports: [CommonModule, ButtonModule, DialogModule, EntityCard, EntityField, ApplicantXpCard],
    providers: [ConfirmationService, MessageService, DialogService, ApplicantService],
    template: ` <app-entity-card>
        @if (applicant()) {
            <div class="flex flex-col gap-6">
                <div class="flex flex-col gap-6">
                    <div class="flex justify-between">
                        <div class="gap-4">
                            <p-button icon="pi pi-arrow-left" class="mr-2" [rounded]="true" [outlined]="true" (click)="goBack()" />
                            <span>Applicant</span>
                        </div>
                    </div>

                    <div class="grid grid-cols-12 gap-6">
                        <app-entity-field class="col-span-6" name="Full Name" [value]="applicant()?.fullName"></app-entity-field>
                        <app-entity-field class="col-span-6" name="Email" [value]="applicant()?.email"></app-entity-field>
                    </div>
                </div>

                <app-applicant-xp-card [applicantId]="applicant()?.id" />
            </div>
        } @else {
            <div></div>
        }
    </app-entity-card>`
})
export class ApplicantDetails implements OnInit {
    private applicantService = inject(ApplicantService);
    private activatedRoute = inject(ActivatedRoute);
    private router = inject(Router);

    protected applicant = signal<ApplicantDto | null>(null);
    protected workExperiences = signal<WorkExperienceDto[]>([]);
    protected skills = signal<SkillDto[]>([]);

    ngOnInit() {
        const id = Number.parseInt(this.activatedRoute.snapshot.paramMap.get('id')!, 10);
        this.applicantService.getById(id).subscribe((value) => {
            this.applicant.set(value);
        });
    }

    protected formatDate(dd: Date) {
        return dd.toLocaleString('ar-SD');
    }

    protected async goBack() {
        await this.router.navigate(['dashboard', 'applicants']);
    }
}
