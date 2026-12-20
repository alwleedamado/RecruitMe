using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using RecruitMe.Application.DTOs;
using RecruitMe.Application.Interfaces;
using RecruitMe.Infrastructure.Identity;

namespace RecruitMe.Api.Controllers;

[ApiController]
[Authorize]
[Route("api/applications")]
public class ApplicationController(IApplicationService applicationService,
    IWebHostEnvironment environment, ICurrentUserService currentUserService) : ControllerBase
{
    [HttpGet]
    public async Task<IActionResult> GetAll(CancellationToken ct)
    {
        var applications = new List<ApplicationDto>();
        if (currentUserService.IsInRole(Roles.Applicant))
        {
            applications = await applicationService.GetApplicationsForApplicaAsync(ct);
        }
        else
        {
            applications = await applicationService.GetApplicationsAsync(ct);
        }
        return Ok(applications);
    }

    [HttpGet("{id:int}")]
    public async Task<IActionResult> GetApplication(int id, CancellationToken ct)
    {
        ApplicationDto? application = null;
        if (currentUserService.IsInRole(Roles.Applicant))
        {
            application = await applicationService.GetByIdForApplicantAsync(id, ct);
        }
        else
        {
            application = await applicationService.GetApplicationByIdAsync(id, ct);
        }
        return Ok(application);
    }

    [HttpPost]
    [Authorize(Roles = Roles.Applicant)]
    public async Task<IActionResult> CreateApplication(CreateApplication req, CancellationToken ct)
    {
        var application = await applicationService.CreateApplicationAsync(req, ct);
        return Ok(application);
    }

    [HttpDelete("{id:int}")]
    [Authorize(Roles = Roles.Applicant)]
    public async Task<IActionResult> DeleteApplication(int id, CancellationToken ct)
    {
        await applicationService.DeleteApplicationAsync(id, ct);
        return Ok();
    }

    [HttpPost("reject")]
    [Authorize(Roles = $"{Roles.HR}, {Roles.Admin}")]
    public async Task<IActionResult> RejectApplication(ApplicationCommand request, CancellationToken ct)
    {
        await applicationService.RejectApplicationAsync(request.Id, ct);
        return Ok();
    }

    [HttpPut("{id:int}")]
    [Authorize(Roles = Roles.Applicant)]
    public async Task<IActionResult> UpdateApplication(int id, [FromBody] UpdateApplicationRequest request, CancellationToken ct)
    {
        if (id != request.Id)
            return BadRequest();
        await applicationService.UpdateApplicationAsync(request, ct);
        return NoContent();
    }

    [HttpPost("submit")]
    [Authorize(Roles = Roles.Applicant)]
    public async Task<IActionResult> SubmitApplication([FromBody] ApplicationCommand dto, CancellationToken ct)
    {
        await applicationService.SubmitApplicationAsync(dto.Id, ct);
        return NoContent();
    }

    [HttpPost("uploadCv")]
    [Authorize(Roles = Roles.Applicant)]
    [RequestSizeLimit(52_428_800)]
    [RequestFormLimits(MultipartBodyLengthLimit = 52_428_800)]
    public async Task<IActionResult> UploadCv(IFormFile cv, CancellationToken ct)
    {
        if (cv is null || cv.Length == 0)
            return BadRequest("No file was uploaded");
        var ext = Path.GetExtension(cv.FileName)?.ToLowerInvariant();
        if (ext is null)
            return BadRequest("Only pdfs are allowed");
        var path = Path.Combine(environment.ContentRootPath, "cvs")!;
        var fileId = Guid.NewGuid();
        var newFilename = $"{fileId}{ext}";
        var newFilePath = Path.Combine(path, newFilename);
        await using var stream = new FileStream(newFilePath, FileMode.Create);
        await cv.CopyToAsync(stream, ct);
        return Ok(new
        {
            Url = $"cvs/{newFilename}"
        });
    }
}
