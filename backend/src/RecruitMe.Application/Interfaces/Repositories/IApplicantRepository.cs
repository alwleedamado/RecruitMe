using RecruitMe.Application.DTOs;
using RecruitMe.Domain.Entities;
using System;
using System.Collections.Generic;
using System.Text;

namespace RecruitMe.Application.Interfaces.Repositories
{
    public interface IApplicantRepository : IRepository<Applicant>
    {
        Task<List<ApplicantDto>> GetApplicants(CancellationToken ct);
        Task AddExperienceAsync(int id, WorkExperience entity);
        Task<Applicant> GetApplicantByIdentity(string identity, CancellationToken cancellationToken);
        Task<ApplicantDto> GetApplicantById(int id);
    }
}
