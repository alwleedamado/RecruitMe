using Microsoft.EntityFrameworkCore;
using RecruitMe.Application.DTOs;
using RecruitMe.Application.Interfaces.Repositories;
using RecruitMe.Domain.Entities;
using System;
using System.Collections.Generic;
using System.Text;

namespace RecruitMe.Infrastructure.Persistence.Repositories
{
    public class ApplicationRepository(ApplicationDbContext context) : RepositoryBase<ApplicationEntity>(context), IApplicationRepository
    {
        public async Task<List<ApplicationDto>> GetApplicationsByIndentity(string identityId)
        {
            var applications = from application in Context.Applications
                                join applicant in Context.Applicants on application.ApplicantId equals applicant.Id
                                join user in Context.Users.Where(u => u.Id == identityId) on applicant.IdentityId equals user.Id
                                select new ApplicationDto
                                {
                                    Id = application.Id,
                                    JobId = application.JobId,
                                    JobPosting = new JobPostingDto
                                    {
                                        Id = application.JobPosting.Id,
                                        Title = application.JobPosting.Title,
                                        Description = application.JobPosting.Description,
                                        Requirements = application.JobPosting.Requirements,
                                        JobType = application.JobPosting.JobType,
                                    },
                                    Status = application.Status,
                                    CvUrl = application.CvUrl,
                                    ApplicantId = applicant.Id,
                                    ApplicantName = user.FullName,
                                    ApplicantEmail = user.Email!,
                                };
            return await applications.ToListAsync();
        }

        public async Task<List<ApplicationDto>> GetSumbitedApplicationsAsync()
        {
                 var applications = from application in Context.Applications.Where(x => x.Status != ApplicationStatus.Draft)
                                join applicant in Context.Applicants on application.ApplicantId equals applicant.Id
                                join user in Context.Users on applicant.IdentityId equals user.Id
                                select new ApplicationDto
                                {
                                    Id = application.Id,
                                    JobId = application.JobId,
                                    JobPosting = new JobPostingDto
                                    {
                                        Id = application.JobPosting.Id,
                                        Title = application.JobPosting.Title,
                                        Description = application.JobPosting.Description,
                                        Requirements = application.JobPosting.Requirements,
                                        JobType = application.JobPosting.JobType,
                                    },
                                    Status = application.Status,
                                    CvUrl = application.CvUrl,
                                    ApplicantId = applicant.Id,
                                    ApplicantName = user.FullName,
                                    ApplicantEmail = user.Email!,
                                };
            return await applications.ToListAsync();
        }

        public async Task<ApplicationDto?> GetByApplicantId(int applicantId, int applicationId)
        {
            var app = from application in Context.Applications.Where(x => x.Id == applicationId)
                                join applicant in Context.Applicants on application.ApplicantId equals applicant.Id
                                join user in Context.Users on applicant.IdentityId equals user.Id
                                select new ApplicationDto
                                {
                                    Id = application.Id,
                                    JobId = application.JobId,
                                    JobPosting = new JobPostingDto
                                    {
                                        Id = application.JobPosting.Id,
                                        Title = application.JobPosting.Title,
                                        Description = application.JobPosting.Description,
                                        Requirements = application.JobPosting.Requirements,
                                        JobType = application.JobPosting.JobType,
                                    },
                                    Status = application.Status,
                                    CvUrl = application.CvUrl,
                                    ApplicantId = applicant.Id,
                                    ApplicantName = user.FullName,
                                    ApplicantEmail = user.Email!,
                                };
            return await app.SingleOrDefaultAsync();
        }

        public async Task<ApplicationDto?> GetApplicationByIdAsync(int id, CancellationToken ct)
        {
             var app = from application in Context.Applications.Where(x => x.Id == id)
                                join applicant in Context.Applicants on application.ApplicantId equals applicant.Id
                                join user in Context.Users on applicant.IdentityId equals user.Id
                                select new ApplicationDto
                                {
                                    Id = application.Id,
                                    JobId = application.JobId,
                                    JobPosting = new JobPostingDto
                                    {
                                        Id = application.JobPosting.Id,
                                        Title = application.JobPosting.Title,
                                        Description = application.JobPosting.Description,
                                        Requirements = application.JobPosting.Requirements,
                                        JobType = application.JobPosting.JobType,
                                    },
                                    Status = application.Status,
                                    CvUrl = application.CvUrl,
                                    ApplicantId = applicant.Id,
                                    ApplicantName = user.FullName,
                                    ApplicantEmail = user.Email!,
                                };
            return await app.SingleOrDefaultAsync(ct);
        }
    }
}
