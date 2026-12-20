import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DialogModule } from 'primeng/dialog';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { DynamicDialogConfig, DynamicDialogRef } from 'primeng/dynamicdialog';
import { ApplicantService } from '@/app/pages/service/applicant.service';

@Component({
    selector: 'app-experience-form',
    imports: [CommonModule, DialogModule, ButtonModule, InputTextModule, ReactiveFormsModule],
    template: `
        <div class="flex flex-col gap-6">
            <div class="grid grid-cols-6 gap-6" [formGroup]="form">
                <div class="col-span-3 sm:col">
                    <label for="name" class="block font-bold mb-3">Company Name</label>
                    <input type="text" pInputText id="name" formControlName="companyName" required autofocus fluid />
                    @if (form.controls['companyName'].touched && form.controls['companyName'].hasError('required')) {
                        <small class="text-red-500">Company name is required.</small>
                    }
                </div>

                <div class="col-span-3 sm:col">
                    <label for="startDate" class="block font-bold mb-3">Start Date</label>
                    <input type="date" autocomplete="false" pInputText id="startDate" formControlName="startDate"
                           required autofocus fluid />
                    @if (form.controls['startDate'].touched && form.controls['startDate'].hasError('required')) {
                        <small class="text-red-500">Start date is required.</small>
                    }
                </div>

                <div class="col-span-3">
                    <label for="endDate" class="block font-bold mb-3">End Date</label>
                    <input type="date" pInputText id="endDate" formControlName="endDate"  fluid />
                    @if (form.controls['endDate'].touched && form.controls['endDate'].hasError('required')) {
                        <small class="text-red-500">End Date is required.</small>
                    }
                </div>

                <div class="col-span-6">
                    <label for="description" class="block font-bold mb-3">Description</label>
                    <input type="text" pInputText id="description" formControlName="description" required autofocus
                           fluid />
                    @if (form.controls['description'].touched && form.controls['description'].hasError('required')) {
                        <small class="text-red-500">Description is required.</small>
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
export class WorkExperienceForm {
    form: FormGroup;
    private ref = inject(DynamicDialogRef);
    private config = inject(DynamicDialogConfig);
    private applicantService = inject(ApplicantService)

    private readonly isEditing: boolean = false;

    constructor(private fb: FormBuilder) {
        const data = this.config.data;
        if (data && data.edit) {
            this.isEditing = true;
        }
        this.form = this.fb.group({
            id: [''],
            applicantId: [null, [Validators.required]],
            companyName: ['', [Validators.required]],
            startDate: [null, [Validators.required]],
            endDate: null,
            description: ['', [Validators.required]]
        });
        if (data) {
            this.form.patchValue({ ...data });
        }
    }

    save() { console.log('invalid', this.form.invalid, this.form.value)
        if (!this.form.invalid) {
            if (!this.isEditing)
                this.applicantService.addWorkExperience(this.form.value).subscribe(() => {
                    this.ref.close(this.form.value);
                });
            else {
                const value = this.form.value;
                this.applicantService.updateWorkExperience(value).subscribe(() => {
                    this.ref.close(this.form.value);
                });
            }
        }
    }

    cancel() {
        this.ref.close();
    }
}
