import { CommonModule } from '@angular/common';
import { Component, inject, input, OnInit, signal } from '@angular/core';
import { ButtonModule } from 'primeng/button';
import { DialogModule } from 'primeng/dialog';
import { InputIconModule } from 'primeng/inputicon';
import { INPUTNUMBER_VALUE_ACCESSOR } from 'primeng/inputnumber';
import { InputTextModule } from 'primeng/inputtext';
import { WorkExperienceForm } from './work-experience-form';
import { SkillForm } from './skill-form';
import { ActivatedRoute } from '@angular/router';
import { ConfirmationService, MessageService } from 'primeng/api';
import { ApplicantDto, WorkExperienceDto } from '@/app/models/applicant.model';
import { DialogService } from 'primeng/dynamicdialog';
import { ApplicantService } from '../service/applicant.service';
import { TagModule } from 'primeng/tag';
import { RequiresPermission } from '@/app/core/directives/requires-permission';

@Component({
    selector: 'app-applicant-xp-card',
    imports: [CommonModule, ButtonModule, InputTextModule, DialogModule, TagModule, RequiresPermission],
    providers: [DialogService, MessageService, ApplicantService],
    standalone: true,
    template: `<div class="flex flex-col gap-6">
        <div class="flex flex-row-reverse gap-2" *requires="['Applicant']" #header>
            <p-button severity="secondary" (click)="addSkill()" label="Add Skill"></p-button>
            <p-button severity="secondary" (click)="addWorkExperience()" label="Add work experience"></p-button>
        </div>
        <div class="flex flex-col">
            <h3 class="mb-0">Skills</h3>
            <div class="flex flex-wrap gap-4">
                @for (skill of applicant()?.skills; track skill.skillName) {
                <p-tag [rounded]="true" severity="info">
                    <div class="flex justify-center align-items-center">
                        <i *requires="['Applicant']" class="pi pi-times cursor-pointer" (click)="deleteSkill(skill.id)"></i>
                        <span class="text-base">{{ skill.skillName }}</span>
                    </div>
                </p-tag>
                }
            </div>
        </div>

        <div class="flex flex-col gap-6">
            <h3>Work Experiences</h3>
            @for (work of applicant()?.workExperiences; track work.companyName) {
            <div class="flex flex-col gap-4">
                <div>
                    <div class="flex items-center gap-4">
                        <span class="font-bold">{{ work.companyName }}</span>
                        <div *requires="['Applicant']" class="flex gap-2">
                            <p-button icon="pi pi-pencil" severity="secondary" [rounded]="true" [outlined]="true" (click)="editWorkExperience(work)"></p-button>
                            <p-button icon="pi pi-trash" severity="danger" [rounded]="true" [outlined]="true" (click)="deleteExperience(work.id)"></p-button>
                        </div>
                    </div>
                    <small class="font-light">{{ work.startDate | date }} | {{ work.endDate | date }}</small>
                </div>
                <p>{{ work.description }}</p>
            </div>
            }
        </div>
    </div>`
})
export class ApplicantXpCard implements OnInit{
    private activatedRoute = inject(ActivatedRoute);
    private confirmationService = inject(ConfirmationService);
    private messageService = inject(MessageService);
    private dialog = inject(DialogService);
    private applicantService = inject(ApplicantService);
    protected applicant = signal<ApplicantDto | null>(null);

    applicantId = input<number>();
    identityId = input<string>();
    ngOnInit(): void {
        if (!!this.applicantId() && !!this.identityId())
            throw new Error("only one of applicantId or identityId can be set at a time");
        else if (!!this.identityId())
        this.applicantService.getByIdentityId(this.identityId()!).subscribe((res) => {
            this.applicant.set(res);
        });
        else if (!!this.applicantId())
            this.applicantService.getById(this.applicantId()!).subscribe(res => this.applicant.set(res));
        else
            throw new Error("You should pass either applicantId or identityId");
    }
    protected addWorkExperience() {
        const ref = this.dialog.open(WorkExperienceForm, {
            header: 'Add Work Experience',
            data: { applicantId: this.applicant()?.id! },
            closable: true,
            dismissableMask: false,
            modal: true
        });
        ref?.onClose.subscribe(() => this.ngOnInit());
    }

    protected addSkill() {
        const ref = this.dialog.open(SkillForm, {
            header: 'Add skill',
            data: { applicantId: this.applicant()?.id },
            closable: true,
            dismissableMask: false,
            modal: true
        });
        ref?.onClose.subscribe(() => this.ngOnInit());
    }
    protected deleteSkill(id: number) {
        this.applicantService.deleteSkill(id).subscribe((res) => {
            this.ngOnInit();
        });
    }

    protected deleteExperience(id: number) {
        this.applicantService.deleteWorkExperience(id).subscribe((res) => {});
    }

    editWorkExperience(work: WorkExperienceDto) {
        const ref = this.dialog.open(WorkExperienceForm, {
            header: 'Add skill',
            data: { ...work, edit: true },
            closable: true,
            dismissableMask: false,
            modal: true
        });
        ref?.onClose.subscribe(() => this.ngOnInit());
    }
}
