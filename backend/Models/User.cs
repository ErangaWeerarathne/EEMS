using System.ComponentModel.DataAnnotations;
using System.Text.Json.Serialization;

namespace EEMS.Models
{
    public class User
    {
        public int Id { get; set; }
        
        [Required]
        public string Username { get; set; } = string.Empty;
        
        [JsonIgnore]
        public string PasswordHash { get; set; } = string.Empty;
        
        [Required]
        public string FullName { get; set; } = string.Empty;
        
        [Required]
        public string Role { get; set; } = "Normal"; // "Admin", "Normal"
        
        public string Location { get; set; } = string.Empty;
        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
        public bool IsActive { get; set; } = true;
        
        [JsonIgnore]
        public List<Equipment> CreatedEquipments { get; set; } = new();
    }
}