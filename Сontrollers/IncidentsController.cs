using System.Security.Claims;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using SecurityIncidentApi.Data;
using SecurityIncidentApi.DTOs;
using SecurityIncidentApi.Models;

namespace SecurityIncidentApi.Controllers;

[ApiController]
[Route("api/[controller]")]
[Authorize]
public class IncidentsController : ControllerBase
{
    private readonly AppDbContext _context;

    public IncidentsController(AppDbContext context)
    {
        _context = context;
    }

    [HttpGet]
    [Authorize(Roles = "Manager,Analyst")]
    public async Task<IActionResult> GetIncidents(
        [FromQuery] string? type,
        [FromQuery] DateTime? date)
    {
        var query = _context.Incidents.AsQueryable();

        if (!string.IsNullOrWhiteSpace(type))
        {
            query = query.Where(x => x.Type.ToLower().Contains(type.ToLower()));
        }

        if (date.HasValue)
        {
            query = query.Where(x => x.Date.Date == date.Value.Date);
        }

        var incidents = await query
            .OrderByDescending(x => x.Date)
            .ToListAsync();

        return Ok(incidents);
    }

    [HttpGet("{id}")]
    [Authorize(Roles = "Manager,Analyst")]
    public async Task<IActionResult> GetIncident(int id)
    {
        var incident = await _context.Incidents.FindAsync(id);

        if (incident == null)
        {
            return NotFound("Инцидент не найден");
        }

        return Ok(incident);
    }

    [HttpPost]
    [Authorize(Roles = "Manager,Analyst")]
    public async Task<IActionResult> CreateIncident(IncidentDto dto)
    {
        var userId = int.Parse(User.FindFirstValue(ClaimTypes.NameIdentifier)!);

        var incident = new Incident
        {
            Type = dto.Type,
            Description = dto.Description,
            Date = dto.Date,
            CreatedByUserId = userId
        };

        _context.Incidents.Add(incident);
        await _context.SaveChangesAsync();

        return Ok(incident);
    }

    [HttpPut("{id}")]
    [Authorize(Roles = "Manager")]
    public async Task<IActionResult> UpdateIncident(int id, IncidentDto dto)
    {
        var incident = await _context.Incidents.FindAsync(id);

        if (incident == null)
        {
            return NotFound("Инцидент не найден");
        }

        incident.Type = dto.Type;
        incident.Description = dto.Description;
        incident.Date = dto.Date;

        await _context.SaveChangesAsync();

        return Ok(incident);
    }

    [HttpDelete("{id}")]
    [Authorize(Roles = "Manager")]
    public async Task<IActionResult> DeleteIncident(int id)
    {
        var incident = await _context.Incidents.FindAsync(id);

        if (incident == null)
        {
            return NotFound("Инцидент не найден");
        }

        _context.Incidents.Remove(incident);
        await _context.SaveChangesAsync();

        return Ok("Инцидент удалён");
    }
}