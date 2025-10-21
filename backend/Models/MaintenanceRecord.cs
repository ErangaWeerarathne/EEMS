using System.ComponentModel.DataAnnotations;

namespace EEMS.Models
{
    public class MaintenanceRecord
    {
        public int Id { get; set; }
        public int EquipmentId { get; set; }
        public Equipment Equipment { get; set; } = null!;
        
        [StringLength(50)]
        public string MaintenanceType { get; set; } = string.Empty; // Routine, Repair, Overhaul
        
        [StringLength(500)]
        public string Description { get; set; } = string.Empty;
        
        [StringLength(200)]
        public string PerformedBy { get; set; } = string.Empty;
        
        public DateTime MaintenanceDate { get; set; }
        public DateTime? NextMaintenanceDate { get; set; }
        public decimal Cost { get; set; }
        
        [StringLength(500)]
        public string Remarks { get; set; } = string.Empty;
        
        public int CreatedById { get; set; }
        public User CreatedBy { get; set; } = null!;
        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
    }
}