import { Injectable, signal, Signal, WritableSignal } from '@angular/core';
import { Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { DataService } from './DataService';
import { ApplicantDto, SkillDto, WorkExperienceDto, XpAndSkillsDto } from '@/app/models/applicant.model';

@Injectable()
export class ApplicantService extends DataService<ApplicantDto> {
    protected endpoint: string = 'applicants';
    constructor(httpClient: HttpClient) {
        super(httpClient);
    }

    getWorkExperiences() {
        return this.httpClient.get<WorkExperienceDto[]>(`${this.apiUrl}/${this.endpoint}/experiences`);
    }

    addWorkExperience(workExperienceDto: WorkExperienceDto) {
        return this.httpClient.post(`${this.apiUrl}/${this.endpoint}/experiences`, workExperienceDto);
    }
    updateWorkExperience(workExperienceDto: WorkExperienceDto) {
        return this.httpClient.put(`${this.apiUrl}/${this.endpoint}/experiences`, workExperienceDto);
    }

    addSkill(skill: SkillDto) {
        return this.httpClient.post(`${this.apiUrl}/${this.endpoint}/skills`, skill);
    }

    updateSkill(skill: SkillDto) {
        return this.httpClient.put(`${this.apiUrl}/${this.endpoint}/skills/${skill.id}`, skill);
    }

    getByIdentityId(identityId: string) {
        return this.httpClient.get<ApplicantDto>(`${this.apiUrl}/${this.endpoint}/identity/${identityId}`);
    }

    getXpAndSkills(applicantId1: number | undefined) {
        return this.httpClient.get<XpAndSkillsDto>(`${this.apiUrl}/${this.endpoint}/xpAndSkills/${applicantId1}`);
    }

    deleteSkill(id: number) {
        return this.httpClient.delete(`${this.apiUrl}/${this.endpoint}/skills/${id}`);
    }

    deleteWorkExperience(id: number) {
        return this.httpClient.delete(`${this.apiUrl}/${this.endpoint}/experiences/${id}`);
    }
}
