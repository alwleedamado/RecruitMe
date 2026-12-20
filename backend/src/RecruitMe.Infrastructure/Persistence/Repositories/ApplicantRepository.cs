using Microsoft.EntityFrameworkCore;
using RecruitMe.Application.DTOs;
using RecruitMe.Application.Interfaces.Repositories;
using RecruitMe.Domain.Entities;
using System;
using System.Collections.Generic;
using System.Text;

namespace RecruitMe.Infrastructure.Persistence.Repositories;

internal class ApplicantRepository(ApplicationDbContext context) : RepositoryBase<Applicant>(context), IApplicantRepository
{
    public async Task<List<ApplicantDto>> GetApplicants(CancellationToken ct)
    {
        var applicants = from applicant in Context.Applicants
                         join user in Context.Users on applicant.IdentityId equals user.Id
                         select new ApplicantDto()
                         {
                             Id = applicant.Id,
                             FullName = user.FullName,
                             Email = user.Email!,
                         };
        return await applicants.ToListAsync(ct);
    }
    public async Task AddExperienceAsync(int id, WorkExperience entity)
    {
        var applicant = await Context.Applicants.SingleAsync(a => a.Id == id);
        applicant.WorkExperiences.Add(entity);
    }

    public async Task<Applicant> GetApplicantByIdentity(string identity, CancellationToken cancellationToken)
    {
        var applicant = await Context.Applicants
            .Include(x => x.Applications)
            .Include(x => x.WorkExperiences)
            .Include(x => x.Skills)
            .SingleAsync(x => x.IdentityId == identity, cancellationToken);
        return applicant;
    }

    public async Task<ApplicantDto> GetApplicantById(int id)
    {
        var entity = from applicant in Context.Applicants.Include(x => x.Skills).Include(x => x.WorkExperiences)
                     .Include(x => x.Skills)
                     join user in Context.Users on applicant.IdentityId equals user.Id
                     where applicant.Id == id
                     select new ApplicantDto()
                     {
                         Id = applicant.Id,
                         FullName = user.FullName,
                         Email = user.Email!,
                         WorkExperiences = applicant.WorkExperiences.Select(x => new WorkExperienceDto
                         {
                             Id = x.Id,
                             CompanyName = x.CompanyName,
                             Description = x.Description,
                             ApplicaId = x.ApplicaId,
                             StartDate = x.StartDate,
                             EndDate = x.EndDate
                         }).ToList(),
                         Skills = applicant.Skills.Select(x => new SkillDto
                         {
                             Id= x.Id,
                             ApplicantId = x.ApplicantId,
                             SkillName = x.SkillName
                         }).ToList()

                     };
        var dto = await entity.FirstAsync();
        return dto;

    }
}
