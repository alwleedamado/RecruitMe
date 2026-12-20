using RecruitMe.Domain.Entities;
using System;
using System.Collections.Generic;
using System.Text;

namespace RecruitMe.Application.DTOs;

public class ApplicationDto
{
    public int Id { get; set; }
    public int ApplicantId { get; set; }
    public required string ApplicantName { get; set; }
    public required string ApplicantEmail { get; set; }
    public int JobId { get; set; }
    public required JobPostingDto JobPosting { get; set; }
    public ApplicationStatus Status { get; set; }
    public required string CvUrl { get; set; }
}

public class CreateApplication
{
    public int JobId { get; set; }
    public required string CvUrl { get; set; }
}

public class UpdateApplicationRequest
{
    public int Id { get; set; }
    public required string CvUrl { get; set; }
}

public class ApplicationCommand
{
    public int Id { get; set; }
}
