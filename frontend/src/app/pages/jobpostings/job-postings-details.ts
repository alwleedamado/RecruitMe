import { Component, inject, OnInit, signal } from '@angular/core';
import { EntityCard } from '@/app/core/components/entity-card';
import { CommonModule } from '@angular/common';
import { ButtonModule } from 'primeng/button';
import { ConfirmationService, MessageService } from 'primeng/api';
import { ActivatedRoute, Router } from '@angular/router';
import { EntityField } from '@/app/core/components/entity-field';
import { DialogService } from 'primeng/dynamicdialog';
import { DialogModule } from 'primeng/dialog';
import { JobPostingService } from '@/app/pages/service/jobPosting.service';
import { JobPostingDto } from '@/app/models/jobPosting.model';
import { JobPostingFrom } from '@/app/pages/jobpostings/job-postings-form';
import { RequiresPermission } from '@/app/core/directives/requires-permission';
import { ApplicationForm } from '@/app/pages/applications/application-form';

@Component({
    selector: 'app-job-postings-details',
    standalone: true,
    imports: [CommonModule, ButtonModule, DialogModule, EntityCard, EntityField, RequiresPermission],
    providers: [ConfirmationService, MessageService, DialogService, JobPostingService, DialogService],
    template: `
        <div class="grid grid-cols-12 gap-6">
            <app-entity-card class="col-span-6 sm:col-span-12">
                @if (jobPosting()) {
                    <div class="flex flex-col gap-6">
                        <div class="flex justify-between">
                            <div>
                                <p-button icon="pi pi-arrow-left" class="mr-2" [rounded]="true" [outlined]="true"
                                          (click)="goBack()" />
                                <span>Job Postings</span>
                            </div>
                            <div *requires="['HR', 'Admin']">
                                <p-button icon="pi pi-pencil" class="mr-2" [rounded]="true" [outlined]="true"
                                          (click)="editJobPosting()" />
                                <p-button icon="pi pi-trash" severity="danger" [rounded]="true" [outlined]="true"
                                          (click)="deleteEmployee()" />
                            </div>
                            <div *requires="['Applicant']">
                                <p-button icon="pi pi-pencil" label="Apply" class="mr-2" (click)="apply()" />
                            </div>
                        </div>

                        <div class="grid grid-cols-12 gap-6">
                            <app-entity-field class="col-span-6" name="Title"
                                              [value]="jobPosting()?.title"></app-entity-field>
                            <app-entity-field class="col-span-6" name="Ends On"
                                              [value]="formatDate(jobPosting()?.endsOn!)"></app-entity-field>
                        </div>
                        <div class="grid grid-cols-12 gap-6">
                            <app-entity-field class="col-span-6" name="Job Type"
                                              [value]="jobPosting()?.jobType"></app-entity-field>
                            <app-entity-field class="col-span-6" name="Location"
                                              [value]="jobPosting()?.location"></app-entity-field>
                        </div>
                        <app-entity-field name="Description" [value]="jobPosting()?.description"></app-entity-field>
                        <app-entity-field name="Requirements" [value]="jobPosting()?.requirements"></app-entity-field>
                    </div>
                } @else {
                    <div></div>
                }
            </app-entity-card>
        </div>
    `
})
export class JobPostingDetails implements OnInit {
    private jobPostingService = inject(JobPostingService);
    private confirmationService = inject(ConfirmationService);
    private messageService = inject(MessageService);
    private activatedRoute = inject(ActivatedRoute);
    private dialog = inject(DialogService);
    jobPosting = signal<JobPostingDto | null>(null);
    private router = inject(Router);

    ngOnInit() {
        this.fetchJobPosting();
    }

    private fetchJobPosting() {
        const id = Number.parseInt(this.activatedRoute.snapshot.paramMap.get('id')!, 10);
        this.jobPostingService.getById(id).subscribe((value) => {
            this.jobPosting.set(value);
        });
    }

    deleteEmployee() {
        this.confirmationService.confirm({
            message: 'Are you sure you want to delete ' + this.jobPosting()?.title + '?',
            header: 'Confirm',
            icon: 'pi pi-exclamation-triangle',
            accept: () => {
                this.jobPostingService.delete(this.jobPosting()?.id!);
                this.messageService.add({
                    severity: 'success',
                    summary: 'Successful',
                    detail: 'Job Posting Deleted',
                    life: 3000
                });
            }
        });
    }

    protected editJobPosting() {
        const ref = this.dialog.open(JobPostingFrom, {
            header: 'Edit Job Posting',
            data: this.jobPosting(),
            closable: true,
            dismissableMask: false,
            modal: true
        });
        ref?.onClose.subscribe((value: JobPostingDto) => {
           this.fetchJobPosting();
        });
    }

    protected formatDate(dd: Date) {
        return dd.toLocaleString('ar-SD');
    }

    protected async goBack() {
        await this.router.navigate(['dashboard', 'job-postings']);
    }

    protected apply(): void {
        const ref = this.dialog.open(ApplicationForm, {
            header: 'Edit Job Posting',
            data: { jobId: this.jobPosting()?.id },
            closable: true,
            dismissableMask: false,
            modal: true
        });
    }
}
