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
            <div class="grid grid-cols-6 gap-6" [formGroup]="experienceForm">
                <div class="col-span-3 sm:col">
                    <label for="name" class="block font-bold mb-3">Company Name</label>
                    <input type="text" pInputText id="name" formControlName="companyName" required autofocus fluid />
                    @if (experienceForm.controls['companyName'].touched && experienceForm.controls['companyName'].hasError('required')) {
                        <small class="text-red-500">Company name is required.</small>
                    }
                </div>

                <div class="col-span-3 sm:col">
                    <label for="startDate" class="block font-bold mb-3">Start Date</label>
                    <input type="date" autocomplete="false" pInputText id="startDate" formControlName="startDate"
                           required autofocus fluid />
                    @if (experienceForm.controls['startDate'].touched && experienceForm.controls['startDate'].hasError('required')) {
                        <small class="text-red-500">Start date is required.</small>
                    }
                </div>

                <div class="col-span-3">
                    <label for="endDate" class="block font-bold mb-3">End Date</label>
                    <input type="date" pInputText id="endDate" formControlName="endDate" required autofocus fluid />
                    @if (experienceForm.controls['endDate'].touched && experienceForm.controls['endDate'].hasError('required')) {
                        <small class="text-red-500">End Date is required.</small>
                    }
                </div>

                <div class="col-span-6">
                    <label for="description" class="block font-bold mb-3">Description</label>
                    <input type="text" pInputText id="description" formControlName="description" required autofocus
                           fluid />
                    @if (experienceForm.controls['description'].touched && experienceForm.controls['description'].hasError('required')) {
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
    experienceForm: FormGroup;
    private ref = inject(DynamicDialogRef);
    private config = inject(DynamicDialogConfig);
    private applicantService = inject(ApplicantService)

    private readonly isEditing: boolean = false;

    constructor(private fb: FormBuilder) {
        const data = this.config.data;
        if (data) {
            this.isEditing = true;
        }
        this.experienceForm = this.fb.group({
            id: [''],
            companyName: ['', [Validators.required]],
            startDate: [null, [Validators.required, Validators.email]],
            endDate: null,
            description: ['', [Validators.required]]
        });
        if (data) {
            this.experienceForm.patchValue({ ...data });
        }
    }

    save() {
        if (!this.experienceForm.invalid) {
            if (!this.isEditing)
                this.applicantService.addWorkExperience(this.experienceForm.value).subscribe(() => {
                    this.ref.close(this.experienceForm.value);
                });
            else {
                const value = this.experienceForm.value;
                this.applicantService.updateWorkExperience(value).subscribe(() => {
                    this.ref.close(this.experienceForm.value);
                });
            }
        }
    }

    cancel() {
        this.ref.close();
    }
}
