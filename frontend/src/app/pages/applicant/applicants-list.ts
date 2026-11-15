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
import { ApplicantService } from '../service/applicant.service';
import { ApplicantDto } from '@/app/models/applicant.model';
import { Router } from '@angular/router';


@Component({
    selector: 'app-applicants',
    standalone: true,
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
        ConfirmDialogModule
    ],
    template: `
        <p-table
            #dt
            [value]="applicants()"
            [rows]="10"
            [paginator]="true"
            [globalFilterFields]="['fullName', 'email']"
            [tableStyle]="{ 'min-width': '75rem' }"
            [(selection)]="selectedApplicants"
            [rowHover]="true"
            dataKey="id"
            currentPageReportTemplate="Showing {first} to {last} of {totalRecords} Applicants"
            [showCurrentPageReport]="true"
            [rowsPerPageOptions]="[10, 20, 30]"
        >
            <ng-template #caption>
                <div class="flex items-center justify-between">
                    <h5 class="m-0">Manage Applicants</h5>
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
                    <th style="min-width: 16rem">ID</th>
                    <th pSortableColumn="name" style="min-width:16rem">
                        Name
                        <p-sortIcon field="fullName" />
                    </th>
                    <th>
                        Email
                        <p-sortIcon field="email" />
                    </th>
                    <th style="min-width: 12rem"></th>
                </tr>
            </ng-template>
            <ng-template #body let-applicant>
                <tr>
                    <td style="width: 3rem">
                        <p-tableCheckbox [value]="applicant" />
                    </td>
                    <td style="min-width: 16rem">{{ applicant.id }}</td>
                    <td style="min-width: 16rem">{{ applicant.fullName }}</td>
                    <td>{{ applicant.email }}</td>
                    <td>
                        <p-button icon="pi pi-eye" class="mr-2" [rounded]="true" [outlined]="true" (click)="viewApplicant(applicant.id)" />
                    </td>
                </tr>
            </ng-template>
        </p-table>

        <p-confirm-dialog [style]="{ width: '450px' }" />
    `,
    providers: [MessageService, ApplicantService, ConfirmationService]
})
export class Applicants implements OnInit {
    applicants = signal<ApplicantDto[]>([]);
    selectedApplicants!: ApplicantDto[] | null;
    @ViewChild('dt') dt!: Table;

    private applicantService =  inject(ApplicantService)
    private router = inject(Router);

    constructor(

    ) {}

    loadData() {
        this.applicantService.loadList();
    }

    ngOnInit() {
        this.loadData();
        this.applicants = this.applicantService.list;
    }

    onGlobalFilter(table: Table, event: Event) {
        table.filterGlobal((event.target as HTMLInputElement).value, 'contains');
    }

    protected async viewApplicant(id: number) {
        await this.router.navigate(['dashboard', 'applicant-details', id]);
    }
}
