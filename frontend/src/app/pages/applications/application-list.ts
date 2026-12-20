import { Component, inject, OnInit, signal, ViewChild } from '@angular/core';
import { ConfirmationService, MessageService } from 'primeng/api';
import { Table, TableModule } from 'primeng/table';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ButtonModule } from 'primeng/button';
import { RippleModule } from 'primeng/ripple';
import { ToastModule } from 'primeng/toast';
import { ToolbarModule } from 'primeng/toolbar';
import { RatingModule } from 'primeng/rating';
import { InputTextModule } from 'primeng/inputtext';
import { TextareaModule } from 'primeng/textarea';
import { SelectModule } from 'primeng/select';
import { RadioButtonModule } from 'primeng/radiobutton';
import { InputNumberModule } from 'primeng/inputnumber';
import { DialogModule } from 'primeng/dialog';
import { TagModule } from 'primeng/tag';
import { InputIconModule } from 'primeng/inputicon';
import { IconFieldModule } from 'primeng/iconfield';
import { ConfirmDialogModule } from 'primeng/confirmdialog';
import { Router } from '@angular/router';
import { ApplicationDto } from '@/app/models/application.model';
import { ApplicationsService } from '@/app/pages/service/applications.service';
import { ApplicationForm } from '@/app/pages/applications/application-form';
import { DialogService } from 'primeng/dynamicdialog';
import { RequiresPermission } from '@/app/core/directives/requires-permission';

@Component({
    selector: 'app-applications',
    standalone: true,
    providers: [MessageService, DialogService, ApplicationsService, ConfirmationService],
    imports: [
        CommonModule,
        TableModule,
        FormsModule,
        ButtonModule,
        RippleModule,
        ToastModule,
        ToolbarModule,
        RatingModule,
        InputTextModule,
        TextareaModule,
        SelectModule,
        RadioButtonModule,
        InputNumberModule,
        DialogModule,
        TagModule,
        InputIconModule,
        IconFieldModule,
        ConfirmDialogModule,
        RequiresPermission
    ],
    template: `
        <p-toolbar *requires="['Applicant']" class="mb-6">
            <ng-template #start>
                <p-button label="New" icon="pi pi-plus" severity="secondary" class="mr-2" (onClick)="apply()" />
            </ng-template>
        </p-toolbar>

        <p-table
            #dt
            [value]="applications()"
            [rows]="10"
            [paginator]="true"
            [globalFilterFields]="['jobTitle', 'applicationName', 'submittedAt', 'status']"
            [tableStyle]="{ 'min-width': '75rem' }"
            [(selection)]="selectedApplicants"
            [rowHover]="true"
            dataKey="id"
            currentPageReportTemplate="Showing {first} to {last} of {totalRecords} Applications"
            [showCurrentPageReport]="true"
            [rowsPerPageOptions]="[10, 20, 30]"
        >
            <ng-template #caption>
                <div class="flex items-center justify-between">
                    <h5 class="m-0">Manage Applications</h5>
                    <p-iconfield>
                        <p-inputicon class="pi pi-search" />
                        <input pInputText type="text" (input)="onGlobalFilter(dt, $event)" placeholder="Search..." />
                    </p-iconfield>
                </div>
            </ng-template>
            <ng-template #header>
                <tr>
                    <th style="width: 3rem">
                        <p-tableHeaderCheckbox />
                    </th>
                    <th style="width: 1rem">ID</th>
                    <th pSortableColumn="name" style="min-width:16rem">
                        Job Title
                        <p-sortIcon field="jobTitle" />
                    </th>
                    <th>
                        Applicant Name
                        <p-sortIcon field="applicationName" />
                    </th>
                    <th>
                        Status
                        <p-sortIcon field="status" />
                    </th>
                    <th style="min-width: 12rem"></th>
                </tr>
            </ng-template>
            <ng-template #body let-application>
                <tr>
                    <td style="width: 3rem">
                        <p-tableCheckbox [value]="application" />
                    </td>
                    <td style="width: 1rem">{{ application.id }}</td>
                    <td style="min-width: 16rem">{{ application.jobPosting.title }}</td>
                    <td>{{ application.applicantName }}</td>
                    <td>{{ application.status }}</td>
                    <td>
                        <p-button icon="pi pi-eye" class="mr-2" [rounded]="true" [outlined]="true" (click)="viewApplication(application.id)" />
                    </td>
                </tr>
            </ng-template>
        </p-table>

        <p-confirm-dialog [style]="{ width: '450px' }" />
    `
})
export class ApplicationList implements OnInit {
    applications = signal<ApplicationDto[]>([]);

    selectedApplicants!: ApplicationDto[] | null;
    @ViewChild('dt') dt!: Table;

    private applicationService = inject(ApplicationsService);
    private router = inject(Router);
    private dialog = inject(DialogService);

    ngOnInit() {
        this.applications = this.applicationService.list;
        this.applicationService.loadList();
    }

    onGlobalFilter(table: Table, event: Event) {
        table.filterGlobal((event.target as HTMLInputElement).value, 'contains');
    }

    protected async viewApplication(id: number) {
        await this.router.navigate(['dashboard', 'application-details', id]);
    }

    protected apply(): void {
        const ref = this.dialog.open(ApplicationForm, {
            header: 'Submit Application',
            closable: true,
            dismissableMask: false,
            modal: true
        });
        ref?.onClose.subscribe((_) => this.ngOnInit());
    }
}
