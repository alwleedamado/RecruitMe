import { Component, inject, signal } from '@angular/core';
import { DynamicDialogConfig, DynamicDialogRef } from 'primeng/dynamicdialog';
import { ApplicationsService } from '../service/applications.service';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { HttpEvent, HttpEventType } from '@angular/common/http';
import { CvUploadResponse } from '@/app/core/models/cv-upload.model';
import { ButtonModule } from 'primeng/button';
import { CommonModule } from '@angular/common';
import { MessageService } from 'primeng/api';
import { DialogModule } from 'primeng/dialog';

@Component({
    selector: 'app-apply-to-job-form',
    imports: [CommonModule, ButtonModule, DialogModule, ReactiveFormsModule],
    providers: [ApplicationsService, MessageService],
    template: ` <div class="flex flex-col gap-6">
        <div class="grid grid-cols-6 gap-6" [formGroup]="form">
            <div class="col-span-12">
                <input type="file" #fileInput (change)="onFileChange($event)" hidden />
                <p-button severity="secondary" (click)="fileInput.click()" label="Uplad CV" />
                @if (fileName()) {
                    <span>{{ fileName() }}</span>
                }
                @if (progress()) {
                    <span>{{ progress() }}%</span>
                }
            </div>
        </div>

        <div class="flex flex-row-reverse">
            <p-button label="Cancel" icon="pi pi-times" text (click)="cancel()" />
            <p-button label="Save" icon="pi pi-check" (click)="save()" />
        </div>
    </div>`
})
export class ApplyToJobForm {
    private ref = inject(DynamicDialogRef);
    private config = inject(DynamicDialogConfig);
    private applicationService = inject(ApplicationsService);
    private fb = inject(FormBuilder);

    protected form: FormGroup;

    protected progress = signal<number | null>(null);
    protected fileName = signal<string | null>(null);
    protected jobId = signal<number>(-1);

    constructor() {
        const data = this.config.data;console.log(data)
        if (!data || !data?.id) throw new Error('The job id must be passed to the form');
        this.form = this.fb.group({
            jobId: [data.id, [Validators.required]],
            cvUrl: [null, [Validators.required]]
        });
    }

    protected cancel() {
        this.ref.close();
    }
    protected save() {
        if (!this.form.invalid) {
             this.applicationService.create(this.form.value).subscribe(() => {
                    this.ref.close();
                });
        }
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
                        }
                        break;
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
