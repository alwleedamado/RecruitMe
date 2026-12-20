using RecruitMe.Application.DTOs;
using RecruitMe.Domain.Entities;

namespace RecruitMe.Application.Interfaces.Repositories
{
    public interface IApplicationRepository : IRepository<ApplicationEntity>
    {
        Task<List<ApplicationDto>> GetApplicationsByIndentity(string identityId);
        Task<List<ApplicationDto>> GetSumbitedApplicationsAsync();
        Task<ApplicationDto?> GetByApplicantId(int applicantId, int applicationId);
        Task<ApplicationDto?> GetApplicationByIdAsync(int id, CancellationToken ct);
    }
}
