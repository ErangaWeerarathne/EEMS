using System.ComponentModel.DataAnnotations;
using System.Text.Json.Serialization;

namespace EEMS.Models
{
    public class EquipmentCategory
    {
        public int Id { get; set; }
        
        [Required]
        [StringLength(200)]
        public string Name { get; set; } = string.Empty;
        
        [StringLength(500)]
        public string Description { get; set; } = string.Empty;
        
        public int? ParentCategoryId { get; set; }
        
        [JsonIgnore]
        public EquipmentCategory? ParentCategory { get; set; }
        
        [Required]
        public int Level { get; set; } // 1: Main, 2: Sub, 3: Type, 4: Sub-Equipment
        
        public List<EquipmentCategory> SubCategories { get; set; } = new();
        public List<SpecificUnit> SpecificUnits { get; set; } = new();
        public List<Equipment> Equipments { get; set; } = new();
        
        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
    }
}