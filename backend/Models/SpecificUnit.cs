using System.ComponentModel.DataAnnotations;
using System.Text.Json.Serialization;

namespace EEMS.Models
{
    public class SpecificUnit
    {
        public int Id { get; set; }
        
        [Required]
        [StringLength(200)]
        public string Name { get; set; } = string.Empty;
        
        [Required]
        public int EquipmentCategoryId { get; set; }
        
        [JsonIgnore]
        public EquipmentCategory EquipmentCategory { get; set; } = null!;
        
        [StringLength(50)]
        public string SerialNumberPrefix { get; set; } = string.Empty;
        
        public List<Equipment> Equipments { get; set; } = new();
        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
    }
}