export interface CreateApplicant {
    fullName: string;
    email: string;
    password: string;
}

export interface ApplicantDto {
    id: number;
    fullName: string;
    email: string;
    workExperiences: WorkExperienceDto[];
    skills: SkillDto[];
}

export interface WorkExperienceDto {
    id: number;
    companyName: string;
    description: string;
    startDate?: string;
    endDate?: string;
    applicantId: number;
}

export interface  SkillDto {
    id: number;
    applicantId: number;
    skillName: string;
}

export interface  XpAndSkillsDto {
    skills: SkillDto[];
    workExperiences: WorkExperienceDto[];
}
