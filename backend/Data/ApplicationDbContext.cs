using Microsoft.EntityFrameworkCore;
using EEMS.Models;

namespace EEMS.Data
{
    public class ApplicationDbContext : DbContext
{
    public ApplicationDbContext(DbContextOptions<ApplicationDbContext> options) : base(options) { }
    
    public DbSet<User> Users { get; set; }
    public DbSet<Equipment> Equipments { get; set; }
    public DbSet<EquipmentCategory> EquipmentCategories { get; set; }
    public DbSet<SpecificUnit> SpecificUnits { get; set; }
    public DbSet<EquipmentStatusHistory> EquipmentStatusHistories { get; set; }
    public DbSet<MaintenanceRecord> MaintenanceRecords { get; set; }
    public DbSet<G47Action> G47Actions { get; set; }
        
        protected override void OnModelCreating(ModelBuilder modelBuilder)
{
    // Configure decimal precision
    modelBuilder.Entity<Equipment>()
        .Property(e => e.OutputPower)
        .HasPrecision(18, 2);
        
    modelBuilder.Entity<Equipment>()
        .Property(e => e.Price)
        .HasPrecision(18, 2);

    modelBuilder.Entity<MaintenanceRecord>()
        .Property(m => m.Cost)
        .HasPrecision(18, 2);

    // Equipment -> SpecificUnit relationship
    modelBuilder.Entity<Equipment>()
        .HasOne(e => e.SpecificUnit)
        .WithMany(su => su.Equipments)
        .HasForeignKey(e => e.SpecificUnitId)
        .OnDelete(DeleteBehavior.Restrict); // Prevent cascade delete
        
    // Equipment -> User relationship (CreatedBy)
    modelBuilder.Entity<Equipment>()
        .HasOne(e => e.CreatedBy)
        .WithMany(u => u.CreatedEquipments)
        .HasForeignKey(e => e.CreatedById)
        .OnDelete(DeleteBehavior.Restrict); // Prevent cascade delete
        
    // EquipmentCategory self-referencing relationship (ParentCategory)
    modelBuilder.Entity<EquipmentCategory>()
        .HasOne(c => c.ParentCategory)
        .WithMany(p => p.SubCategories)
        .HasForeignKey(c => c.ParentCategoryId)
        .OnDelete(DeleteBehavior.Restrict);
        
    // SpecificUnit -> EquipmentCategory relationship
    modelBuilder.Entity<SpecificUnit>()
        .HasOne(su => su.EquipmentCategory)
        .WithMany(ec => ec.SpecificUnits)
        .HasForeignKey(su => su.EquipmentCategoryId)
        .OnDelete(DeleteBehavior.Restrict);
        
    // EquipmentStatusHistory relationships - FIXED: No cascade delete
    modelBuilder.Entity<EquipmentStatusHistory>()
        .HasOne(esh => esh.Equipment)
        .WithMany(e => e.StatusHistory)
        .HasForeignKey(esh => esh.EquipmentId)
        .OnDelete(DeleteBehavior.Restrict);
        
    modelBuilder.Entity<EquipmentStatusHistory>()
        .HasOne(esh => esh.ChangedBy)
        .WithMany()
        .HasForeignKey(esh => esh.ChangedById)
        .OnDelete(DeleteBehavior.Restrict);
        
    // MaintenanceRecord relationships - FIXED: No cascade delete
    modelBuilder.Entity<MaintenanceRecord>()
        .HasOne(mr => mr.Equipment)
        .WithMany(e => e.MaintenanceRecords)
        .HasForeignKey(mr => mr.EquipmentId)
        .OnDelete(DeleteBehavior.Restrict);
        
    modelBuilder.Entity<MaintenanceRecord>()
        .HasOne(mr => mr.CreatedBy)
        .WithMany()
        .HasForeignKey(mr => mr.CreatedById)
        .OnDelete(DeleteBehavior.Restrict);

    // G47Action relationships - FIXED: No cascade delete  
    modelBuilder.Entity<G47Action>()
        .HasOne(ga => ga.Equipment)
        .WithMany(e => e.G47Actions)
        .HasForeignKey(ga => ga.EquipmentId)
        .OnDelete(DeleteBehavior.Restrict);
        
    modelBuilder.Entity<G47Action>()
        .HasOne(ga => ga.ActionBy)
        .WithMany()
        .HasForeignKey(ga => ga.ActionById)
        .OnDelete(DeleteBehavior.Restrict);

    // Seed initial data
    SeedData(modelBuilder);
}
        
        private void SeedData(ModelBuilder modelBuilder)
        {
            // Seed admin user
            modelBuilder.Entity<User>().HasData(
                new User 
                { 
                    Id = 1, 
                    Username = "admin", 
                    PasswordHash = BCrypt.Net.BCrypt.HashPassword("admin123"),
                    FullName = "System Administrator",
                    Role = "Admin",
                    Location = "NHQ",
                    CreatedAt = DateTime.UtcNow,
                    IsActive = true
                }
            );
            
            // We'll add equipment categories seeding in the next step
            // This will be extensive based on your hierarchy
        }
    }
}