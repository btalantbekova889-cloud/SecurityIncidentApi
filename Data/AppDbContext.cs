using Microsoft.EntityFrameworkCore;
using SecurityIncidentApi.Models;

namespace SecurityIncidentApi.Data;

public class AppDbContext : DbContext
{
    public AppDbContext(DbContextOptions<AppDbContext> options) : base(options)
    {
    }

    public DbSet<User> Users { get; set; }

    public DbSet<Incident> Incidents { get; set; }
}