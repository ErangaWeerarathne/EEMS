namespace EEMS.Models
{
    public class EquipmentStatusHistory
    {
        public int Id { get; set; }
        public int EquipmentId { get; set; }
        public Equipment Equipment { get; set; } = null!;
        public string Status { get; set; } = string.Empty;
        public string Remarks { get; set; } = string.Empty;
        public int ChangedById { get; set; }
        public User ChangedBy { get; set; } = null!;
        public DateTime ChangedAt { get; set; } = DateTime.UtcNow;
    }
}