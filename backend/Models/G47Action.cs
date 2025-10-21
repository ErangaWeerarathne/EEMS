using System.ComponentModel.DataAnnotations;

namespace EEMS.Models
{
    public class G47Action
    {
        public int Id { get; set; }
        public int EquipmentId { get; set; }
        public Equipment Equipment { get; set; } = null!;
        
        [StringLength(50)]
        public string ActionType { get; set; } = string.Empty; // Initiate, Approve, Complete
        
        [StringLength(500)]
        public string Remarks { get; set; } = string.Empty;
        
        public int ActionById { get; set; }
        public User ActionBy { get; set; } = null!;
        public DateTime ActionDate { get; set; } = DateTime.UtcNow;
    }
}