using AutoMapper;
using RecruitMe.Application.DTOs;
using RecruitMe.Application.Interfaces;
using RecruitMe.Domain.Entities;
using System;
using System.Collections.Generic;
using System.Text;

namespace RecruitMe.Application.Services;

public class ApplicantService(IMapper mapper, IUnitOfWork unitOfWork, IIdentityService identityService, ICurrentUserService currentUserService) : IApplicantService
{

    private async Task<Applicant> GetApplicantAsync(CancellationToken ct)
    {
        var identityId = currentUserService.UserId!;
        var applicant = await unitOfWork.ApplicantRepository.GetApplicantByIdentity(identityId, ct);
        return applicant;
    }

    public async Task<WorkExperienceDto> AddExperienceAsync(AddExperienceCommand cmd, CancellationToken ct)
    {
        var applicant = await GetApplicantAsync(ct);
        var entity = mapper.Map<WorkExperience>(cmd);
        applicant.WorkExperiences.Add(entity);
        await unitOfWork.SaveChangesAsync(ct);
        var mapped = mapper.Map<WorkExperienceDto>(entity);
        return mapped;
    }

    public async Task CreateApplicantAsync(CreateApplicant request, CancellationToken cancellationToken)
    {
        var id = await identityService.RegisterApplicantAsync(request, cancellationToken);
        var applicant = new Applicant
        {
            IdentityId = id,
            CreatedAt = DateTime.Now,
        };
        await unitOfWork.ApplicantRepository.AddAsync(applicant);
        await unitOfWork.SaveChangesAsync(cancellationToken);
    }

    public async Task DeleteWorkExperience(int id, CancellationToken ct)
    {
        var applicant = await GetApplicantAsync(ct);
        var work = applicant.WorkExperiences.Single(x => x.Id == id);
        applicant.WorkExperiences.Remove(work);
        await unitOfWork.SaveChangesAsync(ct);
    }

    public async Task<List<ApplicantDto>> GetAllApplicantsAsync(CancellationToken ct)
    {
        var entities = await unitOfWork.ApplicantRepository.GetApplicants(ct);
        var mapped = mapper.Map<List<ApplicantDto>>(entities);
        return mapped;
    }

    public async Task<WorkExperienceDto> UpdateExperienceAsync(UpdateExperienceRequest workExperienceDto, CancellationToken ct)
    {
        var applicant = await GetApplicantAsync(ct);
        var work = applicant.WorkExperiences.Find(x => x.Id == workExperienceDto.Id) ?? throw new InvalidOperationException("Work experience not found");
        mapper.Map(workExperienceDto, work);
        await unitOfWork.SaveChangesAsync(ct);
        var ret = mapper.Map<WorkExperienceDto>(work);
        return ret;
    }

    public async Task<SkillDto> AddSkill(AddSkillCommand skillDto, CancellationToken ct)
    {
        var applicant = await GetApplicantAsync(ct);
        var skill = new Skill { SkillName = skillDto.SkillName, ApplicantId = applicant.Id };
        applicant.Skills.Add(skill);
        await unitOfWork.SaveChangesAsync(ct);
        var mapped = mapper.Map<SkillDto>(skill);
        return mapped;
    }

    public async Task<SkillDto> UpdateSkill(SkillDto skillDto, CancellationToken ct)
    {
        var applicant = await GetApplicantAsync(ct);
        var skill = applicant.Skills.Find(x => x.Id == skillDto.Id) ?? throw new InvalidOperationException("skill not found");
        skill.SkillName = skillDto.SkillName;
        await unitOfWork.SaveChangesAsync(ct);
        var mapped = mapper.Map<SkillDto>(skill);
        return mapped;
    }

    public async Task DeleteSkill(int id, CancellationToken ct)
    {
        var applicant = await GetApplicantAsync(ct);
        var skill = applicant.Skills.Find(x => x.Id == id) ?? throw new InvalidOperationException("skill not found");
        applicant.Skills.Remove(skill);
        await unitOfWork.SaveChangesAsync(ct);
    }

    public async Task<ApplicantDto?> GetApplicantByIdAsync(int id)
    {
        var applicant = await unitOfWork.ApplicantRepository.GetApplicantById(id);
        return applicant;
    }

    public async Task<ApplicantDto> GetByIdentityAsync(string identityId, CancellationToken ct)
    {
        var applicant = await unitOfWork.ApplicantRepository.GetApplicantByIdentity(identityId, ct);
        var mapped = mapper.Map<ApplicantDto>(applicant);
        return mapped;
    }

    public async Task DeleteSkillAsync(int id, CancellationToken ct)
    {
        var applicant = await GetApplicantAsync(ct);
        applicant.Skills.RemoveAt(applicant.Skills.FindIndex(x => x.Id == id));
        await unitOfWork.SaveChangesAsync(ct);
    }
}
