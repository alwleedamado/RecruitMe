import { Injectable, signal, Signal, WritableSignal } from '@angular/core';
import { Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { DataService } from './DataService';
import { ApplicantDto, WorkExperienceDto } from '@/app/models/applicant.model';

@Injectable()
export class ApplicantService extends DataService<ApplicantDto> {
    protected endpoint: string = 'applicants';
    constructor(httpClient: HttpClient) {
        super(httpClient);
    }

    getWorkExperiences() {
        return this.httpClient.get<WorkExperienceDto[]>(`${this.endpoint}/experiences`);
    }

    addWorkExperience(workExperienceDto: WorkExperienceDto) {
        return this.httpClient.post(`${this.endpoint}/experiences`, workExperienceDto);
    }
    updateWorkExperience(workExperienceDto: WorkExperienceDto) {
        return this.httpClient.put(`${this.endpoint}/experiences`, workExperienceDto);
    }
}
