import { Component, inject, OnInit, signal, ViewChild } from '@angular/core';
import { ConfirmationService, MessageService } from 'primeng/api';
import { Table, TableModule } from 'primeng/table';
import { CommonModule } from '@angular/common';
import {FormsModule, ReactiveFormsModule} from '@angular/forms';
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
import { filter, from, map } from 'rxjs';
import { concatMap, toArray } from 'rxjs/operators';
import { DatePickerModule } from 'primeng/datepicker';
import { JobPostingDto } from '@/app/models/jobPosting.model';
import { JobPostingService } from '../service/jobPosting.service';
import { DialogService } from 'primeng/dynamicdialog';
import { Router } from '@angular/router';
import { JobPostingFrom } from '@/app/pages/jobpostings/job-postings-form';

@Component({
    selector: 'app-job-posting',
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
        ConfirmDialogModule,
        ReactiveFormsModule,
        DatePickerModule
    ],
    template: `
        <p-toolbar class="mb-6">
            <ng-template #start>
                <p-button label="New" icon="pi pi-plus" severity="secondary" class="mr-2" (onClick)="openNew()" />
                <p-button severity="secondary" label="Delete" icon="pi pi-trash" outlined (onClick)="deleteSelected()" [disabled]="!selectedJobPostings || !selectedJobPostings.length" />
            </ng-template>
        </p-toolbar>

        <p-table
            #dt
            [value]="jobPostings()"
            [rows]="10"
            [paginator]="true"
            [globalFilterFields]="['name', 'jobType', 'location', 'endOn']"
            [tableStyle]="{ 'min-width': '75rem' }"
            [(selection)]="selectedJobPostings"
            [rowHover]="true"
            dataKey="id"
            currentPageReportTemplate="Showing {first} to {last} of {totalRecords} job postings"
            [showCurrentPageReport]="true"
            [rowsPerPageOptions]="[10, 20, 30]"
        >
            <ng-template #caption>
                <div class="flex items-center justify-between">
                    <h5 class="m-0">Manage Job Postings</h5>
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
                    <th pSortableColumn="title" style="min-width:16rem">
                        Title
                        <p-sortIcon field="fullName" />
                    </th>
                    <th>
                        Job Type
                        <p-sortIcon field="jobType" />
                    </th>
                    <th>
                        Location
                        <p-sortIcon field="location" />
                    </th>
                    <th>
                        End Date
                        <p-sortIcon field="endOn" />
                    </th>
                    <th style="min-width: 12rem"></th>
                </tr>
            </ng-template>
            <ng-template #body let-jobPosting>
                <tr>
                    <td style="width: 3rem">
                        <p-tableCheckbox [value]="jobPosting" />
                    </td>
                    <td style="min-width: 16rem">{{ jobPosting.id }}</td>
                    <td style="min-width: 16rem">{{ jobPosting.title }}</td>
                    <td>{{ jobPosting.jobType }}</td>
                    <td>{{ jobPosting.location }}</td>
                    <td>{{ jobPosting.endOn }}</td>

                    <td>
                        <p-button icon="pi pi-eye" class="mr-2" [rounded]="true" [outlined]="true" (click)="viewJobPosting(jobPosting)" />
                    </td>
                </tr>
            </ng-template>
        </p-table>

        <p-confirm-dialog [style]="{ width: '450px' }" />
    `,
    providers: [MessageService, JobPostingService, ConfirmationService, DialogService]
})
export class JobPostingsList implements OnInit {
    jobPostings = signal<JobPostingDto[]>([]);

    selectedJobPostings!: JobPostingDto[] | null;

    @ViewChild('dt') dt!: Table;

    private jobPostingService = inject(JobPostingService);
    private messageService = inject(MessageService);
    private confirmationService = inject(ConfirmationService);
    private router = inject(Router);
    private dialog = inject(DialogService);

    ngOnInit() {
        this.jobPostings = this.jobPostingService.list;
        this.loadData();
    }

    loadData() {
        this.jobPostingService.loadList();
    }

    onGlobalFilter(table: Table, event: Event) {
        table.filterGlobal((event.target as HTMLInputElement).value, 'contains');
    }

    openNew() {
        this.dialog.open(JobPostingFrom, {
            header: 'Create Job Posting',
            width: '640px',
            closable: true,
            dismissableMask: false,
            modal: true
        });
    }

    deleteSelected() {
        this.confirmationService.confirm({
            message: 'Are you sure you want to delete the selected postings?',
            header: 'Confirm',
            icon: 'pi pi-exclamation-triangle',
            accept: async () => {
                from(this.selectedJobPostings || [])
                    .pipe(
                        filter((x) => x !== null),
                        map((jobPosting) => jobPosting!.id),
                        concatMap((id) => this.jobPostingService.delete(id)),
                        toArray()
                    )
                    .subscribe(() => {
                        this.messageService.add({
                            severity: 'success',
                            summary: 'Successful',
                            detail: 'Job posting Deleted',
                            life: 3000
                        });
                    });
            }
        });
    }

   async viewJobPosting(job: JobPostingDto) {
        await this.router.navigate([ 'dashboard', 'job-postings-details', job.id]);
    }
}
