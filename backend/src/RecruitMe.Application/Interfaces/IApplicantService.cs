using RecruitMe.Application.DTOs;
using RecruitMe.Domain.Entities;
using System;
using System.Collections.Generic;
using System.Text;

namespace RecruitMe.Application.Interfaces
{
    public interface IApplicantService
    {
        Task<List<ApplicantDto>> GetAllApplicantsAsync(CancellationToken ct);
        Task<ApplicantDto?> GetApplicantByIdAsync(int id);
        Task<WorkExperienceDto> AddExperienceAsync(AddExperienceCommand cmd, CancellationToken ct);
        Task<WorkExperienceDto> UpdateExperienceAsync(UpdateExperienceRequest workExperienceDto, CancellationToken ct);
        Task DeleteWorkExperience(int id, CancellationToken ct);
        Task<SkillDto> AddSkill(AddSkillCommand workExperienceDto, CancellationToken ct);
        Task<SkillDto> UpdateSkill(SkillDto workExperienceDto, CancellationToken ct);
        Task CreateApplicantAsync(CreateApplicant request, CancellationToken cancellationToken);
        Task<ApplicantDto> GetByIdentityAsync(string identityId, CancellationToken ct);
        Task DeleteSkillAsync(int id, CancellationToken ct);
    }
}
