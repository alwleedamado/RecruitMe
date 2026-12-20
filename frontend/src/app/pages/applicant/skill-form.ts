import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DialogModule } from 'primeng/dialog';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { DynamicDialogConfig, DynamicDialogRef } from 'primeng/dynamicdialog';
import { ApplicantService } from '@/app/pages/service/applicant.service';

@Component({
    selector: 'app-skill-form',
    imports: [CommonModule, DialogModule, ButtonModule, InputTextModule, ReactiveFormsModule],
    template: `
        <div class="flex flex-col gap-6">
            <div class="grid grid-cols-6 gap-6" [formGroup]="form">
                <div class="col-span-3 sm:col">
                    <label for="skill" class="block font-bold mb-3">Skill Name</label>
                    <input type="text" pInputText id="skill" formControlName="skillName" required autofocus fluid />
                    @if (form.controls['skillName'].touched && form.controls['skillName'].hasError('required')) {
                        <small class="text-red-500">Skill is required.</small>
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
export class SkillForm {
    form: FormGroup;
    private ref = inject(DynamicDialogRef);
    private config = inject(DynamicDialogConfig);
    private applicantService = inject(ApplicantService);

    private readonly isEditing: boolean = false;

    constructor(private fb: FormBuilder) {
        const data = this.config.data;console.log(this.config.data)
        if (data && data.edit) {
            this.isEditing = true;
        }
        this.form = this.fb.group({
            id: '',
            applicantId: [null, [Validators.required]],
            skillName: ['', [Validators.required]],
        });
        if (data) {
            this.form.patchValue({ ...data });
        }
    }

    save() {console.log(this.form.invalid, this.form.value)
        if (!this.form.invalid) {
            if (!this.isEditing)
                this.applicantService.addSkill(this.form.value).subscribe(() => {
                    this.ref.close(this.form.value);
                });
            else {
                const value = this.form.value;
                this.applicantService.updateSkill(value).subscribe(() => {
                    this.ref.close(this.form.value);
                });
            }
        }
    }

    cancel() {
        this.ref.close();
    }
}
