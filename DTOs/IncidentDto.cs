namespace SecurityIncidentApi.DTOs;

public class IncidentDto
{
    public string Type { get; set; } = string.Empty;

    public string Description { get; set; } = string.Empty;

    public DateTime Date { get; set; }
}