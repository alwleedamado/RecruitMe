import { Component, inject, OnInit, signal } from '@angular/core';
import { HrService } from '@/app/pages/service/hr.service';
import { EntityCard } from '@/app/core/components/entity-card';
import { CommonModule } from '@angular/common';
import { ButtonModule } from 'primeng/button';
import { ConfirmationService, MessageService } from 'primeng/api';
import { HrModel } from '@/app/models/hr.model';
import { ActivatedRoute, Router } from '@angular/router';
import { EntityField } from '@/app/core/components/entity-field';
import { HrForm } from '@/app/pages/hr/hr-form';
import { DialogService } from 'primeng/dynamicdialog';
import { DialogModule } from 'primeng/dialog';
import { ApplicationsService } from '../service/applications.service';
import { ApplicationDto, ApplicationStatus } from '@/app/models/application.model';

@Component({
    selector: 'app-application-details',
    standalone: true,
    imports: [CommonModule, ButtonModule, DialogModule, EntityCard, EntityField],
    providers: [ConfirmationService, MessageService, DialogService, ApplicationsService],
    template: `
        <app-entity-card>
            @if (application()) {
                <div class="flex flex-col gap-6">
                    <div class="flex justify-between">
                        <div>
                            <p-button icon="pi pi-arrow-left" class="mr-2" [rounded]="true" [outlined]="true"
                                      (click)="goBack()" />

                            <span>Application #{{application()?.id}}</span>
                        </div>
                        <div>
                            <p-button icon="pi pi-pencil" class="mr-2" [rounded]="true" [outlined]="true"
                                      (click)="editApplication()" />
                            <p-button icon="pi pi-trash" severity="danger" [rounded]="true" [outlined]="true"
                                      (click)="deleteApplication()" />
                        </div>
                    </div>

                    <div class="grid grid-cols-12 gap-6">
                        <app-entity-field class="col-span-6" name="Titile"
                                          [value]="application()?.jobPosting?.title"></app-entity-field>
                        <app-entity-field class="col-span-6" name="Job Type"
                                          [value]="application()?.jobPosting?.jobType"></app-entity-field>
                        <app-entity-field class="col-span-6" name="Applicant Name"
                                          [value]="application()?.applicantName"></app-entity-field>
                        <app-entity-field class="col-span-6" name="Applicant Email"
                                          [value]="application()?.applicantEmail"></app-entity-field>

                    </div>
                </div>
            } @else {
                <div></div>
            }
        </app-entity-card> `
})
export class ApplicationDetails implements OnInit {
    private applicationService = inject(ApplicationsService);
    private confirmationService = inject(ConfirmationService);
    private messageService = inject(MessageService);
    private activatedRoute = inject(ActivatedRoute);
    private dialog = inject(DialogService);
    private router = inject(Router);

    application = signal<ApplicationDto | null>(null);

    ngOnInit() {
        const id = Number.parseInt(this.activatedRoute.snapshot.paramMap.get('id')!, 10);
        this.applicationService.getById(id).subscribe((value) => {
            this.application.set(value);
            console.log("applicaiton", value)
        });
    }

    deleteApplication() {
        if (this.application()?.status !== ApplicationStatus.Draft){
            this.messageService.add({
                text: "Cannot delete application after submission",
                severity: "error"
            });
        } else {
            this.confirmationService.confirm({
                message: 'Are you sure you want to delete ' + this.application()?.jobPosting.title + '?',
                header: 'Confirm',
                icon: 'pi pi-exclamation-triangle',
                accept: () => {
                    this.applicationService.delete(this.application()?.id!);
                    this.messageService.add({
                        severity: 'success',
                        summary: 'Successful',
                        detail: 'HrList Deleted',
                        life: 3000
                    });
                }
            });
        }
    }

    protected editApplication() {
        if (this.application()?.status == ApplicationStatus.Draft) {
            const ref = this.dialog.open(HrForm, {
                header: 'Edit Application',
                data: this.application(),
                closable: true,
                dismissableMask: false,
                modal: true
            });
            ref?.onClose.subscribe((value: ApplicationDto) => {
                if (value) {
                    this.applicationService.update(this.application()?.id!, value);
                    this.application.set(value);
                }
            });
        }
    }

    protected formatDate(dd: Date) {
        return dd.toLocaleString('ar-SD');
    }

    protected async goBack() {
        await this.router.navigate([ 'job-postings']);
    }
}
