import { Component, inject, OnDestroy, OnInit, signal } from '@angular/core';
import { EntityCard } from '@/app/core/components/entity-card';
import { CommonModule } from '@angular/common';
import { ButtonModule } from 'primeng/button';
import { ConfirmationService, MessageService } from 'primeng/api';
import { ActivatedRoute, Router } from '@angular/router';
import { EntityField } from '@/app/core/components/entity-field';
import { HrForm } from '@/app/pages/hr/hr-form';
import { DialogService } from 'primeng/dynamicdialog';
import { DialogModule } from 'primeng/dialog';
import { ApplicationsService } from '../service/applications.service';
import { ApplicationDto, ApplicationStatus } from '@/app/models/application.model';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { ConfirmDialog, ConfirmDialogModule } from 'primeng/confirmdialog';
import { RequiresPermission } from '@/app/core/directives/requires-permission';
import { ApplicantXpCard } from '../applicant/ApplicantXpCard';

@Component({
    selector: 'app-application-details',
    standalone: true,
    imports: [CommonModule, ButtonModule, DialogModule, ConfirmDialogModule, EntityCard, EntityField, ConfirmDialog, RequiresPermission, ApplicantXpCard],
    providers: [ConfirmationService, MessageService, DialogService, ApplicationsService],
    template: `
        <app-entity-card>
            @if (application()) {
                <div #header class="flex justify-between">
                    <div>
                        <p-button icon="pi pi-arrow-left" class="mr-2" [rounded]="true" [outlined]="true" (click)="goBack()" />

                        <span>Application #{{ application()?.id }}</span>
                    </div>
                    @if (isDraft()) {
                        <div *requires="['Applicant']">
                            <p-button label="Submit" class="mr-2" (click)="submitApplication()" />
                            <p-button icon="pi pi-pencil" class="mr-2" [rounded]="true" [outlined]="true" (click)="editApplication()" />
                            <p-button icon="pi pi-trash" severity="danger" [rounded]="true" [outlined]="true" (click)="deleteApplication()" />
                        </div>
                    }
                    @if (isSubmited()) {
                        <div *requires="['Admin', 'HR']">
                            <p-button label="Accept" class="mr-2" (click)="acceptApplication()" />
                            <p-button label="Reject" severity="danger" [outlined]="true" (click)="rejectApplication()" />
                        </div>
                    }
                </div>
                <div class="flex flex-col gap-6">
                    <div class="grid grid-cols-12 gap-6">
                        <app-entity-field class="col-span-6" name="Title" [value]="application()?.jobPosting?.title"></app-entity-field>
                        <app-entity-field class="col-span-6" name="Status" [value]="application()?.status"></app-entity-field>
                        <app-entity-field class="col-span-6" name="Job Type" [value]="application()?.jobPosting?.jobType"></app-entity-field>
                        <app-entity-field class="col-span-6" name="Applicant Name" [value]="application()?.applicantName"></app-entity-field>
                        <app-entity-field class="col-span-6" name="Applicant Email" [value]="application()?.applicantEmail"></app-entity-field>
                    </div>
                    <app-applicant-xp-card [applicantId]="application()?.applicantId"/>
                    <div>
                        @if (this.cvUrl()) {
                            <iframe [src]="this.cvUrl()" title="CV Preview" style="width: 80%; height: 80vh; border: 0;margin-top: 4rem;"></iframe>
                        }
                    </div>
                </div>
            } @else {
                <div></div>
            }
        </app-entity-card>

        <p-confirm-dialog [style]="{ width: '450px' }"></p-confirm-dialog>
    `
})
export class ApplicationDetails implements OnInit, OnDestroy {
    private applicationService = inject(ApplicationsService);
    private confirmationService = inject(ConfirmationService);
    private messageService = inject(MessageService);
    private activatedRoute = inject(ActivatedRoute);
    private dialog = inject(DialogService);
    private router = inject(Router);
    private santizer = inject(DomSanitizer);

    protected application = signal<ApplicationDto | null>(null);
    protected cvUrl = signal<SafeResourceUrl | null>(null);
    private objectUrl: string | null = null;

    ngOnInit() {
        const id = Number.parseInt(this.activatedRoute.snapshot.paramMap.get('id')!, 10);
        this.applicationService.getById(id).subscribe((value) => {
            this.application.set(value);
            this.loadCv();
        });
    }

    loadCv() {
        this.releasePdf();

        const uri = this.application()?.cvUrl;
        if (uri) {
            this.applicationService.getCv(uri).subscribe({
                next: (value) => {
                    this.objectUrl = URL.createObjectURL(value);
                    this.cvUrl.set(this.santizer.bypassSecurityTrustResourceUrl(this.objectUrl));
                },
                error: (err) => console.error(err)
            });
        }
    }

    releasePdf() {
        this.cvUrl.set(null);
        if (this.objectUrl) {
            URL.revokeObjectURL(this.objectUrl);
            this.objectUrl = null;
        }
    }

    deleteApplication() {
        this.confirmationService.confirm({
            message: 'Are you sure you want to delete ' + this.application()?.jobPosting.title + '?',
            header: 'Confirm',
            icon: 'pi pi-exclamation-triangle',
            accept: () => {
                this.applicationService.delete(this.application()?.id!);
                this.messageService.add({
                    severity: 'success',
                    summary: 'Successful',
                    detail: 'Application Deleted',
                    life: 3000
                });
            }
        });
    }

    protected acceptApplication() {
        this.applicationService.acceptApplication(this.application()?.id!).subscribe({
            next: () => {
                this.ngOnInit();
            },
            error: (err) => {
                this.messageService.add({
                    severity: 'danger',
                    summary: 'Error',
                    detail: `Failed to accept application: ${err.message}`,
                    life: 3000
                });
            }
        });
    }

    protected rejectApplication() {
        this.confirmationService.confirm({
            message: 'Are you sure you want to delete ' + this.application()?.jobPosting.title + '?',
            header: 'Confirm',
            icon: 'pi pi-exclamation-triangle',
            accept: () => {
                this.applicationService.rejectApplication({ id: this.application()?.id! }).subscribe({
                    next: () => {
                        this.ngOnInit();
                    },
                    error: (err) => {
                        this.messageService.add({
                            severity: 'danger',
                            summary: 'Error',
                            detail: `Failed to reject application: ${err.message}`,
                            life: 3000
                        });
                    }
                });
                this.messageService.add({
                    severity: 'success',
                    summary: 'Successful',
                    detail: 'Application Rejected',
                    life: 3000
                });
            }
        });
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
                    this.loadCv();
                }
            });
        }
    }

    protected formatDate(dd: Date) {
        return dd.toLocaleString('ar-SD');
    }

    protected async goBack() {
        await this.router.navigate(['dashboard', 'applications']);
    }

    protected submitApplication() {
        this.applicationService.submitApplication({ id: this.application()?.id! }).subscribe((_) => {});
    }

    protected isDraft() {
        return this.application()?.status === ApplicationStatus.Draft;
    }

    protected isSubmited() {
        console.log('fuck js', this.application(), this.application()?.status == ApplicationStatus.Submited);
        return this.application()?.status === ApplicationStatus.Submited;
    }

    ngOnDestroy(): void {
        this.releasePdf();
    }
}
