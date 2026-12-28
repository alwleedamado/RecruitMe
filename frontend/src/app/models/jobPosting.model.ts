export interface JobPostingDto {
    id: number;
    title: string;
    description: string;
    requirements: string;
    jobType: string;
    location?: string;
    endsOn: Date;
    createdAt: Date;
}

export interface CreateJobPosting {
    title: string;
    description: string;
    requirements: string;
    jobType: string;
    location?: string;
    endsOn: Date;
}

export interface UpdateJobPosting extends CreateJobPosting {
    id: string;
    title: string;
    description: string;
    requirements: string;
    jobType: string;
    location?: string;
    endsOn: Date;
}

export enum JobType {
    OnSite,
    Hybrid,
    Remote,
}
