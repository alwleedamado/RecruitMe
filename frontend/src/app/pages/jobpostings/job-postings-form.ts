import { InputTextModule } from 'primeng/inputtext';
import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { ButtonModule } from 'primeng/button';
import { AbstractControl, FormBuilder, FormGroup, ReactiveFormsModule, ValidationErrors, ValidatorFn, Validators } from '@angular/forms';
import { JobPostingService } from '../service/jobPosting.service';
import { JobType } from '@/app/models/jobPosting.model';
import { DatePickerModule } from 'primeng/datepicker';
import { DynamicDialogConfig, DynamicDialogRef } from 'primeng/dynamicdialog';
import { DialogModule } from 'primeng/dialog';
import { Select } from 'primeng/select';

@Component({
    selector: 'app-joposting-form',
    standalone: true,
    imports: [CommonModule, DialogModule,DatePickerModule, ButtonModule, InputTextModule, DatePickerModule, ReactiveFormsModule, Select],
    providers: [JobPostingService],
    template: `
        <div class="flex flex-col gap-6 w-full">
            <div class="grid grid-cols-6 gap-6" [formGroup]="jobPostingForm">
                <div class="col-span-3">
                    <label for="title" class="block font-bold mb-3">Title</label>
                    <input type="text" pInputText id="title" formControlName="title" required autofocus fluid />
                    @if (jobPostingForm.controls['title'].touched && jobPostingForm.controls['title'].hasError('required')) {
                        <small class="text-red-500">Title is required.</small>
                    }
                </div>

                <div class="col-span-3">
                    <label for="jobType" class="block font-bold mb-3">Job Type</label>
                    <p-select id="jobType" [options]="jobTypes" formControlName="jobType" required fluid />
                    @if (jobPostingForm.controls['jobType'].touched && jobPostingForm.controls['jobType'].hasError('required')) {
                        <small class="text-red-500">Job type is required.</small>
                    }
                </div>

                <div class="col-span-3">
                    <label for="location" class="block font-bold mb-3">Location</label>
                    <input type="text" pInputText id="location" formControlName="location" required fluid />
                    @if (jobPostingForm.controls['location'].touched && jobPostingForm.controls['location'].hasError('required')) {
                        <small class="text-red-500">Location is required for on-site and hybrid job types.</small>
                    }
                </div>

                <div class="col-span-3">
                    <label for="endOn" class="block font-bold mb-3">Hire Date</label>
                    <p-datePicker formControlName="endsOn" datatype="string" inputId="endsOn" appendTo="body"
                                  [showIcon]="true" [fluid]="true"></p-datePicker>
                    @if (jobPostingForm.controls['endsOn'].touched && jobPostingForm.controls['endsOn'].hasError('required')) {
                        <small class="text-red-500">job posting end date is required.</small>
                    }
                </div>
                <div class="col-span-6">
                    <label for="description" class="block font-bold mb-3">Description</label>
                    <textarea pInputText id="description" formControlName="description" required fluid></textarea>
                    @if (jobPostingForm.controls['description'].touched && jobPostingForm.controls['description'].hasError('required')) {
                        <small class="text-red-500">Description is required.</small>
                    }
                </div>
                <div class="col-span-6">
                    <label for="requirements" class="block font-bold mb-3">Requirements</label>
                    <textarea pInputText id="requirements" formControlName="requirements" required fluid></textarea>
                    @if (jobPostingForm.controls['requirements'].touched && jobPostingForm.controls['requirements'].hasError('required')) {
                        <small class="text-red-500">Requirements is required.</small>
                    }
                </div>
            </div>

            <div class="flex gap-4 flex-row-reverse">
                <p-button label="Cancel" icon="pi pi-times" text (click)="close()" />
                <p-button label="Save" icon="pi pi-check" (click)="save()" />
            </div>
        </div>
    `
})
export class JobPostingFrom {
    jobPostingForm: FormGroup;
    private jobPostingService = inject(JobPostingService);
    private ref = inject(DynamicDialogRef);
    private config = inject(DynamicDialogConfig);
    private readonly isEditing: boolean = false;
    protected jobTypes = ['OnSite', 'Hybrid', 'Remote'];

    constructor(fb: FormBuilder) {
        if (this.config.data) {
            this.isEditing = true;
        }
        this.jobPostingForm = fb.group({
            id: [''],
            title: ['', [Validators.required]],
            jobType: ['', [Validators.required]],
            location: ['', [Validators.required]],
            description: ['', [Validators.required]],
            requirements: ['', [Validators.required]],
            endsOn: ['', [Validators.required]]
        });
        this.jobPostingForm.controls['location'].addValidators([validJobLocation(this.jobPostingForm.controls['jobType'])]);
        console.log(this.config.data);
        if (this.isEditing) this.jobPostingForm.setValue(this.config.data);
    }

    save() {
        if (!this.jobPostingForm.invalid) {
            if (!this.isEditing) {
                this.jobPostingService.create(this.jobPostingForm.value).subscribe(() => {
                    this.ref.close(this.jobPostingForm.value);
                });
            } else {
                let value = this.jobPostingForm.value;
                this.jobPostingService.update(value.id, this.jobPostingForm.value).subscribe(() => {
                    this.ref.close(this.jobPostingForm.value);
                });
            }
        }
    }

    close() {
        this.ref.close();
    }
}

function validJobLocation(jobTpeCnt: AbstractControl): ValidatorFn {
    return (cnt: AbstractControl): ValidationErrors | null => {
        const jobType = jobTpeCnt.value;
        const value = cnt.value as string;
        if (jobType == JobType.OnSite || JobType.Hybrid) {
            return value.trim().length == 0 ? { required: true } : null;
        }
        return null;
    };
}
