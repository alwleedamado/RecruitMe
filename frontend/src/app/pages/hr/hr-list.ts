import { Component, inject, OnDestroy, OnInit, signal } from '@angular/core';
import { ConfirmationService, MessageService } from 'primeng/api';
import { Table, TableModule } from 'primeng/table';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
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
import { HrService } from '../service/hr.service';
import { HrModel } from '@/app/models/hr.model';
import { filter, from, map } from 'rxjs';
import { concatMap, toArray } from 'rxjs/operators';
import { DialogService } from 'primeng/dynamicdialog';
import { HrForm } from '@/app/pages/hr/hr-form';
import { Router } from '@angular/router';

@Component({
    selector: 'app-hr-list',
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
        ReactiveFormsModule
    ],
    template: `
        <p-toolbar class="mb-6">
            <ng-template #start>
                <p-button label="New" icon="pi pi-plus" severity="secondary" class="mr-2" (onClick)="openNew()" />
                <p-button severity="secondary" label="Delete" icon="pi pi-trash" outlined (onClick)="deleteSelected()" [disabled]="!selectedEmployees || !selectedEmployees.length" />
            </ng-template>
        </p-toolbar>

        <p-table
            #dt
            [value]="employees()"
            [rows]="10"
            [paginator]="true"
            [globalFilterFields]="['name']"
            [tableStyle]="{ 'min-width': '75rem' }"
            [(selection)]="selectedEmployees"
            [rowHover]="true"
            dataKey="id"
            currentPageReportTemplate="Showing {first} to {last} of {totalRecords} hrEmployee"
            [showCurrentPageReport]="true"
            [rowsPerPageOptions]="[10, 20, 30]"
        >
            <ng-template #caption>
                <div class="flex items-center justify-between">
                    <h5 class="m-0">Manage Employees</h5>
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
            <ng-template #body let-hrEmployee>
                <tr>
                    <td style="width: 3rem">
                        <p-tableCheckbox [value]="hrEmployee" />
                    </td>
                    <td style="min-width: 16rem">{{ hrEmployee.id }}</td>
                    <td style="min-width: 16rem">{{ hrEmployee.fullName }}</td>
                    <td>{{ hrEmployee.email }}</td>
                    <td>
                        <p-button icon="pi pi-eye" class="mr-2" [rounded]="true" [outlined]="true" (click)="viewEmployee(hrEmployee)" />
                    </td>
                </tr>
            </ng-template>
        </p-table>

        <p-confirm-dialog [style]="{ width: '450px' }"></p-confirm-dialog>
    `,
    providers: [MessageService, DialogService, ConfirmationService, HrService]
})
export class HrList implements OnInit {
    employees = signal<HrModel[]>([]);

    selectedEmployees!: HrModel[] | null;

    private hrService = inject(HrService);
    private messageService = inject(MessageService);
    private confirmationService = inject(ConfirmationService);
    private dialog = inject(DialogService);
    private router = inject(Router);


    ngOnInit() {
        this.employees = this.hrService.list;
        this.loadData();
    }

    loadData() {
        this.hrService.loadList();

    }

    deleteSelected() {
        this.confirmationService.confirm({
            message: 'Are you sure you want to delete the selected employees?',
            header: 'Confirm',
            icon: 'pi pi-exclamation-triangle',
            accept: async () => {
                from(this.selectedEmployees || [])
                    .pipe(
                        filter((x) => x !== null),
                        map((employee) => employee!.id),
                        concatMap((id) => this.hrService.delete(id)),
                        toArray()
                    )
                    .subscribe(() => {
                        this.messageService.add({
                            severity: 'success',
                            summary: 'Successful',
                            detail: 'Employee Deleted',
                            life: 3000
                        });
                    });
            }
        });
    }

    onGlobalFilter(table: Table, event: Event) {
        table.filterGlobal((event.target as HTMLInputElement).value, 'contains');
    }

    openNew() {
        this.dialog.open(HrForm, {
            header: 'Create Employee',
            data: undefined,
            width: '640px',
            closable: true,
            dismissableMask: false,
            modal: true
        });
    }

    async viewEmployee(hrEmployee: HrModel) {
        await this.router.navigate([ 'dashboard', 'hr-details', hrEmployee.id]);
    }
}
