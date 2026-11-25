import { JobPostingDto } from "./jobPosting.model";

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

export interface CreateApplication {
    jobId: number;
}

export enum ApplicationStatus {
    Draft,
    Submited,
    Accepted,
    Rejected
}
