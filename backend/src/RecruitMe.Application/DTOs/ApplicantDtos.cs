using System;
using System.Collections.Generic;
using System.Text;

namespace RecruitMe.Application.DTOs;

public class CreateApplicant
{
    public required string FullName { get; set; }
    public required string Email { get; set; }
    public required string Password { get; set; }
}

public class ApplicantDto
{
    public int Id { get; set; }
    public required string FullName { get; set; }
    public required string Email { get; set; }
    public List<ApplicationDto> Applications { get; set; } = [];
    public List<WorkExperienceDto> WorkExperiences { get; set; } = [];
    public List<SkillDto> Skills { get; set; } = [];
}
public class AddExperienceCommand
{
    public required string CompanyName { get; set; }
    public required string Description { get; set; }
    public DateTime? StartDate { get; set; }
    public DateTime? EndDate { get; set; }
    public int ApplicaId { get; set; }
}
public class WorkExperienceDto
{
    public int Id { get; set; }
    public required string CompanyName { get; set; }
    public required string Description { get; set; }
    public DateTime? StartDate { get; set; }
    public DateTime? EndDate { get; set; }
    public int ApplicaId { get; set; }
}

public class UpdateExperienceRequest
{
    public int Id { get; set; }
    public required string CompanyName { get; set; }
    public required string Description { get; set; }
    public DateTime? StartDate { get; set; }
    public DateTime? EndDate { get; set; }
}

public class SkillDto
{
    public int Id { get; set; }
    public int ApplicantId { get; set; }
    public required string SkillName {  get; set; }
}

public class AddSkillCommand
{
    public int ApplicantId { get; set; }
    public required string SkillName { get; set; }
}
