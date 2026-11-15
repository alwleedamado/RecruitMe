import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DialogModule } from 'primeng/dialog';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { AbstractControl, FormBuilder, FormGroup, ReactiveFormsModule, ValidationErrors, ValidatorFn, Validators } from '@angular/forms';
import { DynamicDialogConfig, DynamicDialogRef } from 'primeng/dynamicdialog';
import { HrService } from '@/app/pages/service/hr.service';

@Component({
    selector: 'app-hr-form',
    imports: [CommonModule, DialogModule, ButtonModule, InputTextModule, ReactiveFormsModule],
    template: `
        <div class="flex flex-col gap-6">
            <div class="grid grid-cols-6 gap-6" [formGroup]="employeeForm">
                <div class="col-span-3 sm:col">
                    <label for="name" class="block font-bold mb-3">Name</label>
                    <input type="text" pInputText id="name" formControlName="fullName" required autofocus fluid />
                    @if (employeeForm.controls['fullName'].touched && employeeForm.controls['fullName'].hasError('required')) {
                        <small class="text-red-500">Full name is required.</small>
                    }
                </div>

                <div class="col-span-3 sm:col">
                    <label for="email" class="block font-bold mb-3">Email</label>
                    <input type="text" autocomplete="false" pInputText id="email" formControlName="email" required autofocus fluid />
                    @if (employeeForm.controls['email'].touched && employeeForm.controls['email'].hasError('required')) {
                        <small class="text-red-500">Email is required.</small>
                    }
                    @if (employeeForm.controls['email'].touched && employeeForm.controls['email'].hasError('email')) {
                        <small class="text-red-500">Please enter a valid email.</small>
                    }
                </div>


                <div class="col-span-3">
                    <label for="name" class="block font-bold mb-3">Hire Date</label>
                    <input type="date" pInputText id="name" formControlName="hiredDate" required autofocus fluid />
                    @if (employeeForm.controls['hiredDate'].touched && employeeForm.controls['hiredDate'].hasError('required')) {
                        <small class="text-red-500">hireDate is required.</small>
                    }
                </div>

                <div class="col-span-3">
                    <label for="salary" class="block font-bold mb-3">Salary</label>
                    <input type="text" pInputText id="salary" formControlName="salary" required autofocus fluid />
                    @if (employeeForm.controls['salary'].touched && employeeForm.controls['salary'].hasError('required')) {
                        <small class="text-red-500">Salary is required.</small>
                    }
                    @if (employeeForm.controls['salary'].touched && employeeForm.controls['salary'].hasError('min')) {
                        <small class="text-red-500">Salary must be a positive value.</small>
                    }
                </div>
            </div>

            <div class="flex flex-row-reverse">
                <p-button label="Cancel" icon="pi pi-times" text (click)="cancel()" />
                <p-button label="Save" icon="pi pi-check" (click)="save()" />
            </div>
        </div>
    `
})
export class ApplicationForm {
    employeeForm: FormGroup;
    private ref = inject(DynamicDialogRef);
    private config = inject(DynamicDialogConfig);
    private readonly isEditing: boolean = false;

    constructor(
        private fb: FormBuilder,
        private hrService: HrService
    ) {
        const data = this.config.data;
        if (data) {
            this.isEditing = true;
        }
        this.employeeForm = this.fb.group({
            id: [''],
            fullName: ['', [Validators.required]],
            email: ['', [Validators.required, Validators.email]],
            hiredDate: [new Date(), [Validators.required]],
            salary: [0, [Validators.required, Validators.min(0)]]
        });
        if (data) {
            this.employeeForm.patchValue({ ...data });
        } else {
            this.employeeForm.addControl("password", fb.control('', [Validators.required]));
            this.employeeForm.addControl('confirmPassword', fb.control('', [Validators.required]));
            this.employeeForm.controls['confirmPassword'].addValidators(passwordValidator(this.employeeForm.controls['password']));
        }
    }

    save() {
        if (!this.employeeForm.invalid) {
            if (!this.isEditing)
            this.hrService.create(this.employeeForm.value).subscribe(() => {
                this.ref.close(this.employeeForm.value);
            });
            else {
                const value = this.employeeForm.value;
                this.hrService.update(value.id, value).subscribe(() => {
                    this.ref.close(this.employeeForm.value);
                })
            }
        }
    }

    cancel() {
        this.ref.close();
    }
}

function passwordValidator(passwordCtl: AbstractControl): ValidatorFn {
    return (confirmPasswordCtl: AbstractControl): ValidationErrors | null => {
        const password = passwordCtl.value;
        const confirmPassword = confirmPasswordCtl.value;
        return password === confirmPassword ? null : { mismatch: true };
    };
}
