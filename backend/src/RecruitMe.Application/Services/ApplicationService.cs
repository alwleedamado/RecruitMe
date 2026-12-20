using AutoMapper;
using RecruitMe.Application.DTOs;
using RecruitMe.Application.Interfaces;
using RecruitMe.Domain.Entities;

using System;
using System.Collections.Generic;
using System.Text;

namespace RecruitMe.Application.Services
{
    public class ApplicationService(ICurrentUserService currentUserService, IUnitOfWork unitOfWork, IMapper mapper) : IApplicationService
    {
        private readonly ICurrentUserService _currentUserService = currentUserService;
        private readonly IUnitOfWork _unitOfWork = unitOfWork;

        private async Task<Applicant> GetApplicantAsync(CancellationToken ct)
        {
            var identityId = _currentUserService.UserId!;
            var applicant = await _unitOfWork.ApplicantRepository.GetApplicantByIdentity(identityId, ct);
            return applicant;
        }

        public async Task<ApplicationDto> CreateApplicationAsync(CreateApplication request, CancellationToken ct)
        {
            var applicant = await GetApplicantAsync(ct);
            if (applicant.Applications.Any(x => x.JobId == request.JobId))
                throw new InvalidOperationException("Cannot apply to the same job twice");
            var mapped = mapper.Map<ApplicationEntity>(request);
            mapped.CreatedBy = _currentUserService.UserId!;
            mapped.CreatedAt = DateTime.Now;
            mapped.Status = ApplicationStatus.Draft;
            applicant.Applications.Add(mapped);
            await _unitOfWork.SaveChangesAsync(ct);
            var ret = mapper.Map<ApplicationDto>(mapped);
            return ret;
        }

        public async Task DeleteApplicationAsync(int id, CancellationToken ct)
        {
            var application = await _unitOfWork.ApplicationRepository.GetByIdAsync(id)
                ?? throw new ArgumentNullException($"Application with id({id}) not found.");
            if (application.Status != ApplicationStatus.Draft)
                throw new InvalidOperationException("You can only delete applications i n the draft stage");
            _unitOfWork.ApplicationRepository.Delete(application);
            await _unitOfWork.SaveChangesAsync(ct);
        }

        public async Task<ApplicationDto> GetByIdForApplicantAsync(int id, CancellationToken ct)
        {
            var applicant = await GetApplicantAsync(ct);
            var application = await _unitOfWork.ApplicationRepository.GetByApplicantId(applicant.Id, id);
            var mapped = mapper.Map<ApplicationDto>(application);
            return mapped;
        }

        public async Task<List<ApplicationDto>> GetApplicationsAsync(CancellationToken ct)
        {
            var applications = await _unitOfWork.ApplicationRepository.GetSumbitedApplicationsAsync();
            return mapper.Map<List<ApplicationDto>>(applications);
        }

        public async Task RejectApplicationAsync(int id, CancellationToken ct)
        {
            var application = await _unitOfWork.ApplicationRepository.GetByIdAsync(id)
                ?? throw new ArgumentNullException($"Application with id({id}) not found.");
             if (application.Status != ApplicationStatus.Submited)
                throw new InvalidOperationException("Application should be in the submited state to reject it.");
            application.Status = ApplicationStatus.Rejected;
            application.UpdatedAt = DateTime.Now;
            await _unitOfWork.SaveChangesAsync(ct);
        }

        public async Task UpdateApplicationAsync(UpdateApplicationRequest request, CancellationToken ct)
        {
            var applicant = await GetApplicantAsync(ct);
             var application = await _unitOfWork.ApplicationRepository.GetByIdAsync(request.Id)
                ?? throw new InvalidOperationException($"Application with id({request.Id}) not found");
            if (application.ApplicantId != applicant.Id)
                throw new InvalidOperationException("Not Allowed");
            mapper.Map(request, application);
            await _unitOfWork.SaveChangesAsync(ct);
        }

        public async Task SubmitApplicationAsync(int id,  CancellationToken ct)
        {
            var applicant = await GetApplicantAsync(ct);
            var application = await _unitOfWork.ApplicationRepository.GetByIdAsync(id)
                ?? throw new InvalidOperationException($"Application with id({id}) not found");
            if (application.ApplicantId != applicant.Id)
                throw new InvalidOperationException("Not Allowed");
            if (application.Status != ApplicationStatus.Draft)
                throw new InvalidOperationException("Application should be in the draft state to submited.");
            application.Status = ApplicationStatus.Submited;
            application.UpdatedAt = DateTime.Now;
            application.UpdatedBy = applicant.IdentityId;
            await _unitOfWork.SaveChangesAsync(ct);
        }

        public async Task<List<ApplicationDto>> GetApplicationsForApplicaAsync(CancellationToken ct)
        {
            var identityId = _currentUserService.UserId!;
            var applications = await _unitOfWork.ApplicationRepository.GetApplicationsByIndentity(identityId);
            return applications;
        }

        public async Task<ApplicationDto?> GetApplicationByIdAsync(int id, CancellationToken ct)
        {
            var application = await _unitOfWork.ApplicationRepository.GetApplicationByIdAsync(id, ct);
            return application;
        }
    }
}
