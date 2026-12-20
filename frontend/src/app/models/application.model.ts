import { JobPostingDto } from './jobPosting.model';

export interface ApplicationDto {
    id: number;
    applicantId: number;
    applicantName: string;
    applicantEmail: string;
    jobId: number;
    jobPosting: JobPostingDto;
    status: ApplicationStatus;
    cvUrl: string;
}

export interface SubmitApplication {
    id: number;
}

export enum ApplicationStatus {
    Draft = "Draft",
    Submited = "Submited",
    Accepted = "Accepted",
    Rejected = "Rejected"
}
