using System.ComponentModel.DataAnnotations;
using System.Text.Json.Serialization;

namespace EEMS.Models
{
    public class Equipment
    {
        public int Id { get; set; }
        
        [Required]
        [StringLength(100)]
        public string SerialNumber { get; set; } = string.Empty;
        
        // Foreign keys for hierarchy
        public int SpecificUnitId { get; set; }
        public SpecificUnit SpecificUnit { get; set; } = null!;
        
        // Basic Information
        [StringLength(100)]
        public string Make { get; set; } = string.Empty;
        
        [StringLength(100)]
        public string Model { get; set; } = string.Empty;
        
        [StringLength(50)]
        public string FrequencyBand { get; set; } = string.Empty;
        
        public decimal OutputPower { get; set; }
        
        // Procurement Details
        [StringLength(100)]
        public string ProcurementFileNo { get; set; } = string.Empty;
        
        public DateTime ProcurementFileDate { get; set; }
        public decimal Price { get; set; }
        
        // Technical Details
        public DateTime QCIdate { get; set; }
        public DateTime WarrantyExpiryDate { get; set; }
        
        [StringLength(50)]
        public string SecurityLevel { get; set; } = "Non Secure";
        
        [StringLength(100)]
        public string EquipmentType { get; set; } = string.Empty;
        
        // Location Tracking
        [StringLength(200)]
        public string InitialInstalledLocation { get; set; } = string.Empty;
        
        public DateTime InitialInstalledDate { get; set; }
        
        [StringLength(200)]
        public string PresentLocation { get; set; } = string.Empty;
        
        public DateTime PresentInstalledDate { get; set; }
        
        // Status
        [StringLength(50)]
        public string EquipmentStatus { get; set; } = "Operational";
        
        // G47 Information
        [StringLength(50)]
        public string G47Grade { get; set; } = string.Empty;
        
        [StringLength(100)]
        public string G47ReferenceNo { get; set; } = string.Empty;
        
        public bool IsG47 { get; set; } = false;
        
        // Additional
        [StringLength(1000)]
        public string Remarks { get; set; } = string.Empty;
        
        // Audit
        public int CreatedById { get; set; }
        
        [JsonIgnore]
        public User CreatedBy { get; set; } = null!;
        
        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
        public DateTime UpdatedAt { get; set; } = DateTime.UtcNow;
        
        // Navigation properties
        public List<EquipmentStatusHistory> StatusHistory { get; set; } = new();
        public List<MaintenanceRecord> MaintenanceRecords { get; set; } = new();
        public List<G47Action> G47Actions { get; set; } = new();
    }
}