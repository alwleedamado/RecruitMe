using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using RecruitMe.Application.DTOs;
using RecruitMe.Application.Interfaces;
using RecruitMe.Infrastructure.Identity;

namespace RecruitMe.Api.Controllers;

[Route("api/applicants")]
[Authorize]
[ApiController]
public class ApplicantController(IApplicantService applicantService, IApplicationService applicationService) : ControllerBase
{
    [HttpGet]
    public async Task<IActionResult> GetAll(CancellationToken ct) {
        var applicants = await applicantService.GetAllApplicantsAsync(ct);
        return Ok(applicants);
    }

    [HttpGet("{id}")]
    public async Task<IActionResult> Get(int id) {
        var applicant = await applicantService.GetApplicantByIdAsync(id);
        if (applicant == null) {
            return NotFound();
        }
        return Ok(applicant);
    }

    [HttpGet("identity/{identityId}")]
    public async Task<IActionResult> GetByIdentityAsync(string identityId, CancellationToken ct)
    {
        var applicant = await applicantService.GetByIdentityAsync(identityId, ct);
        return Ok(applicant);
    }

    [HttpPost("experiences")]
    [Authorize(Roles = Roles.Applicant)]
    public async Task<IActionResult> AddWorkExperience([FromBody] AddExperienceCommand cmd, CancellationToken ct)
    {
        await applicantService.AddExperienceAsync(cmd, ct);
        return Ok();
    }

    [HttpPut("experiences/{id:int}")]
    [Authorize(Roles = Roles.Applicant)]
    public async Task<IActionResult> UpdateWorkExperience(int id, [FromBody] UpdateExperienceRequest workExperienceDto, CancellationToken ct)
    {
        if (id != workExperienceDto.Id)
            return BadRequest();
        await applicantService.UpdateExperienceAsync(workExperienceDto, ct);
        return Ok();
    }

    [HttpDelete("experiences")]
    [Authorize(Roles = Roles.Applicant)]
    public async Task<IActionResult> DeleteWorkExperience(int id, CancellationToken ct)
    {
        await applicantService.DeleteWorkExperience(id, ct);
        return Ok();
    }

    [HttpPost("skills")]
    [Authorize(Roles = Roles.Applicant)]
    public async Task<IActionResult> AddSkill([FromBody] AddSkillCommand command, CancellationToken ct)
    {
        await applicantService.AddSkill(command, ct);
        return Ok();
    }

    [HttpPut("skills/{id:int}")]
    [Authorize(Roles = Roles.Applicant)]
    public async Task<IActionResult> UpdateSkill(int id, [FromBody] SkillDto workExperienceDto, CancellationToken ct)
    {
        if (id != workExperienceDto.Id)
            return BadRequest();
        await applicantService.UpdateSkill(workExperienceDto, ct);
        return Ok();
    }

    [HttpDelete("skills/{id:int}")]
    [Authorize(Roles = Roles.Applicant)]
    public async Task<IActionResult> DeleteSkill(int id, CancellationToken ct)
    {
        await applicantService.DeleteSkillAsync(id, ct);
        return Ok();
    }
}
