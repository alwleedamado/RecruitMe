using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using RecruitMe.Application.DTOs;
using RecruitMe.Application.Interfaces;

namespace RecruitMe.Api.Controllers;

[ApiController]
[Route("api/hr")]
[Authorize]
public class HrController(IHrService hrService) : ControllerBase
{
    [HttpGet]
    public async Task<IActionResult> GetAll(CancellationToken cancellationToken)
    {
        var ret = await hrService.GetAllAsync(cancellationToken);
        return Ok(ret);
    }

    [HttpPost]
    [Authorize(Roles = "Admin")]
    public async Task<ActionResult> Create(RegisterHrRequest request, CancellationToken cancellationToken)
    {
        var dto = await hrService.CreateHrAsync(request, cancellationToken);
        return Ok(dto);
    }

    [HttpGet("{id:int}")]
    public async Task<IActionResult> GetById(int id)
    {
        var ret = await hrService.GetByIdAsync(id);
        return Ok(ret);
    }

    [HttpPut("{id:int}")]
    public async Task<IActionResult> Update(int id, [FromBody] UpdateHr hr, CancellationToken ct)
    {
        if (id != hr.Id)
            return BadRequest();
        await hrService.UpdateEmployee(hr, ct);
        return NoContent();
    }

    [HttpGet("identity/{identityId}")]
    public async Task<IActionResult> GetByIdentity(string identityId, CancellationToken ct)
    {
        var employee = await hrService.GetByIdentityIdAsync(identityId, ct);
        return Ok(employee);
    }
}
