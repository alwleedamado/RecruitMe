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

@Component({
    selector: 'app-hr-details',
    standalone: true,
    imports: [CommonModule, ButtonModule, DialogModule, EntityCard, EntityField],
    providers: [ConfirmationService, MessageService, DialogService, HrService],
    template: `
        <app-entity-card>
            @if (employee()) {
                <div class="flex flex-col gap-6">
                    <div class="flex justify-between">
                        <div>
                            <p-button icon="pi pi-arrow-left" class="mr-2" [rounded]="true" [outlined]="true"
                                      (click)="goBack()" />

                            <span>Employees</span>
                        </div>
                        <div>
                            <p-button icon="pi pi-pencil" class="mr-2" [rounded]="true" [outlined]="true"
                                      (click)="editApplication()" />
                            <p-button icon="pi pi-trash" severity="danger" [rounded]="true" [outlined]="true"
                                      (click)="deleteEmployee()" />
                        </div>
                    </div>

                    <div class="grid grid-cols-12 gap-6">
                        <app-entity-field class="col-span-6" name="Full Name"
                                          [value]="employee()?.fullName"></app-entity-field>
                        <app-entity-field class="col-span-6" name="Email"
                                          [value]="employee()?.email"></app-entity-field>
                        <app-entity-field class="col-span-6" name="Salary"
                                          [value]="employee()?.salary"></app-entity-field>
                        <app-entity-field class="col-span-6" name="Hire Date"
                                          [value]="formatDate(employee()?.hiredDate!)"></app-entity-field>
                    </div>
                </div>
            } @else {
                <div></div>
            }
        </app-entity-card> `
})
export class ApplicationDetails implements OnInit {
    private applicantService = inject(HrService);
    private confirmationService = inject(ConfirmationService);
    private messageService = inject(MessageService);
    private activatedRoute = inject(ActivatedRoute);
    private dialog = inject(DialogService);
    private router = inject(Router);

    employee = signal<HrModel | null>(null);

    ngOnInit() {
        const id = Number.parseInt(this.activatedRoute.snapshot.paramMap.get('id')!, 10);
        this.applicantService.getById(id).subscribe((value) => {
            this.employee.set(value);
        });
    }

    deleteEmployee() {
        this.confirmationService.confirm({
            message: 'Are you sure you want to delete ' + this.employee()?.fullName + '?',
            header: 'Confirm',
            icon: 'pi pi-exclamation-triangle',
            accept: () => {
                this.applicantService.delete(this.employee()?.id!);
                this.messageService.add({
                    severity: 'success',
                    summary: 'Successful',
                    detail: 'HrList Deleted',
                    life: 3000
                });
            }
        });
    }

    protected editApplication() {
        const ref = this.dialog.open(HrForm, {
            header: 'Edit Employee',
            data: this.employee(),
            closable: true,
            dismissableMask: false,
            modal: true
        });
        ref?.onClose.subscribe((value: HrModel) => {
            if (value) {
                this.applicantService.update(this.employee()?.id!, value);
                this.employee.set(value);
            }
        });
    }

    protected formatDate(dd: Date) {
        return dd.toLocaleString('ar-SD');
    }

    protected async goBack() {
        await this.router.navigate([ 'job-postings']);
    }
}
