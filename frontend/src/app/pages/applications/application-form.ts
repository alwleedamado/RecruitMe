import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DialogModule } from 'primeng/dialog';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { FormBuilder, FormGroup, ReactiveFormsModule, ValidationErrors, ValidatorFn, Validators } from '@angular/forms';
import { DynamicDialogConfig, DynamicDialogRef } from 'primeng/dynamicdialog';
import { SelectModule } from 'primeng/select';
import { ApplicationsService } from '@/app/pages/service/applications.service';
import { JobPostingService } from '@/app/pages/service/jobPosting.service';
import { JobPostingDto } from '@/app/models/jobPosting.model';
import { CvUploadResponse } from '@/app/core/models/cv-upload.model';
import { HttpEvent, HttpEventType } from '@angular/common/http';

@Component({
    selector: 'app-hr-form',
    imports: [CommonModule, DialogModule, ButtonModule, InputTextModule, ReactiveFormsModule, SelectModule],
    providers: [ApplicationsService, JobPostingService],
    template: `
        <div class="flex flex-col gap-6">
            <div class="grid grid-cols-6 gap-6" [formGroup]="form">
                <div class="col-span-12">
                    <label for="name" class="block font-bold mb-3">Job Posting</label>
                    <p-select [options]="jobs()" optionLabel="title" optionValue="id" formControlName="jobId" fluid></p-select>
                    @if (form.controls['jobId'].touched && form.controls['jobId'].hasError('required')) {
                        <small class="text-red-500">Job is required.</small>
                    }
                </div>

                <div class="col-span-12">
                    <input type="file" #fileInput (change)="onFileChange($event)" hidden />
                    <p-button severity="secondary" (click)="fileInput.click()" label="Uplad CV" />
                        @if (fileName()) {
                            <span>{{ fileName() }}</span>
                        }
                        @if (progress()) {
                            <span>{{ progress() }}%</span>
                        }
                        @if (form.controls['cvUrl'].touched && form.controls['cvUrl'].hasError('required')) {
                            <small class="text-red-500">JCv required.</small>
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
export class ApplicationForm implements OnInit {
    form: FormGroup;
    private ref = inject(DynamicDialogRef);
    private config = inject(DynamicDialogConfig);
    private readonly isEditing: boolean = false;
    private fb = inject(FormBuilder);
    private applicationService = inject(ApplicationsService);
    private jobPostingService = inject(JobPostingService);

    protected jobs = signal<JobPostingDto[]>([]);
    protected progress = signal<number | null>(null);
    protected fileName = signal<string | null>(null);

    constructor() {
        const data = this.config.data;
        if (data) {
            this.isEditing = true;
        }
        this.form = this.fb.group({
            id: '',
            jobId: ['', Validators.required],
            cvUrl: ['', Validators.required]
        });
        if (data) {
            this.form.patchValue(data);
        }
    }

    ngOnInit() {
        this.jobs = this.jobPostingService.list;
        this.jobPostingService.loadList();
    }

    save() {
        if (!this.form.invalid) {
            let value = this.form.value;

            if (!this.isEditing)
                this.applicationService.create(value).subscribe(() => {
                    this.ref.close(value);
                });
            else {
                this.applicationService.update(value.id, value).subscribe(() => {
                    this.ref.close(value);
                });
            }
        }
    }

    cancel() {
        this.ref.close();
    }

    protected onFileChange($event: Event) {
        const input = $event?.target as HTMLInputElement;
        const file = input.files?.[0];

        if (!file) return;
        this.fileName.set(file.name);
        let formData = new FormData();
        formData.append('cv', file, file.name);
        this.applicationService.uploadCv(formData).subscribe({
            next: (res: HttpEvent<CvUploadResponse>) => {
                switch (res.type) {
                    case HttpEventType.UploadProgress:
                        if (res.total) {
                            const percentage = (100 * res.loaded) / res.total;
                            this.progress.set(percentage);
                        } break;
                    case HttpEventType.Response:
                        const value = res.body;
                        if (value) {
                            this.form.controls['cvUrl'].setValue(value.url);
                        }
                }
            },
            error: (err) => {
                this.form.controls['cvUrl'].setValue(null);
                console.error(err);
            }
        });
    }
}
