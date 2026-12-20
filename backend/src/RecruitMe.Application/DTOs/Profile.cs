using AutoMapper;
using RecruitMe.Domain.Entities;

namespace RecruitMe.Application.DTOs;

public class MappingProfile : Profile
{
   public MappingProfile()
    {
        CreateMap<Hr, HrDto>();
        CreateMap<UpdateHr, Hr>();
        CreateMap<JobPosting, JobPostingDto>();
        CreateMap<Applicant, ApplicantDto>();
        CreateMap<WorkExperience, WorkExperienceDto>();
        CreateMap<AddExperienceCommand, WorkExperience>();
        CreateMap<CreateJobPosting, JobPosting>();
        CreateMap<JobPosting, JobPostingDto>();

        CreateMap<ApplicationEntity, ApplicationDto>();
        CreateMap<UpdateApplicationRequest, ApplicationEntity>();
        CreateMap<CreateApplication, ApplicationEntity>();

        CreateMap<Skill, SkillDto>();
    }
}
