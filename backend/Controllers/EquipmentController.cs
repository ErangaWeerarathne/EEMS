using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using EEMS.Models;
using EEMS.Data;
using Microsoft.AspNetCore.Authorization;
using System.Security.Claims;

namespace EEMS.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    [Authorize]
    public class EquipmentController : ControllerBase
    {
        private readonly ApplicationDbContext _context;

        public EquipmentController(ApplicationDbContext context)
        {
            _context = context;
        }

        [HttpGet]
        public async Task<IActionResult> GetEquipments()
        {
            var equipments = await _context.Equipments
                .Include(e => e.SpecificUnit)
                    .ThenInclude(su => su.EquipmentCategory)
                .Include(e => e.CreatedBy)
                .ToListAsync();
                
            return Ok(equipments);
        }

        [HttpGet("{id}")]
        public async Task<IActionResult> GetEquipment(int id)
        {
            var equipment = await _context.Equipments
                .Include(e => e.SpecificUnit)
                    .ThenInclude(su => su.EquipmentCategory)
                .Include(e => e.CreatedBy)
                .FirstOrDefaultAsync(e => e.Id == id);

            if (equipment == null)
                return NotFound();

            return Ok(equipment);
        }

        [HttpPost]
        public async Task<IActionResult> CreateEquipment(Equipment equipment)
        {
            // Set created by user ID from token
            var userId = int.Parse(User.FindFirst(ClaimTypes.NameIdentifier)?.Value ?? "1");
            equipment.CreatedById = userId;
            equipment.CreatedAt = DateTime.UtcNow;
            equipment.UpdatedAt = DateTime.UtcNow;

            _context.Equipments.Add(equipment);
            await _context.SaveChangesAsync();

            return CreatedAtAction(nameof(GetEquipment), new { id = equipment.Id }, equipment);
        }

        [HttpPut("{id}")]
        public async Task<IActionResult> UpdateEquipment(int id, Equipment equipment)
        {
            if (id != equipment.Id)
                return BadRequest();

            var existingEquipment = await _context.Equipments.FindAsync(id);
            if (existingEquipment == null)
                return NotFound();

            // Check permissions for G47 equipment
            if (existingEquipment.IsG47 && !User.IsInRole("Admin"))
                return Forbid("Only admins can modify G47 equipment");

            // Update fields
            existingEquipment.SerialNumber = equipment.SerialNumber;
            existingEquipment.SpecificUnitId = equipment.SpecificUnitId;
            existingEquipment.Make = equipment.Make;
            existingEquipment.Model = equipment.Model;
            existingEquipment.FrequencyBand = equipment.FrequencyBand;
            existingEquipment.OutputPower = equipment.OutputPower;
            existingEquipment.ProcurementFileNo = equipment.ProcurementFileNo;
            existingEquipment.ProcurementFileDate = equipment.ProcurementFileDate;
            existingEquipment.Price = equipment.Price;
            existingEquipment.QCIdate = equipment.QCIdate;
            existingEquipment.WarrantyExpiryDate = equipment.WarrantyExpiryDate;
            existingEquipment.SecurityLevel = equipment.SecurityLevel;
            existingEquipment.EquipmentType = equipment.EquipmentType;
            existingEquipment.InitialInstalledLocation = equipment.InitialInstalledLocation;
            existingEquipment.InitialInstalledDate = equipment.InitialInstalledDate;
            existingEquipment.PresentLocation = equipment.PresentLocation;
            existingEquipment.PresentInstalledDate = equipment.PresentInstalledDate;
            existingEquipment.EquipmentStatus = equipment.EquipmentStatus;
            existingEquipment.G47Grade = equipment.G47Grade;
            existingEquipment.G47ReferenceNo = equipment.G47ReferenceNo;
            existingEquipment.IsG47 = equipment.IsG47;
            existingEquipment.Remarks = equipment.Remarks;
            existingEquipment.UpdatedAt = DateTime.UtcNow;

            await _context.SaveChangesAsync();

            return NoContent();
        }

        [HttpDelete("{id}")]
        [Authorize(Roles = "Admin")]
        public async Task<IActionResult> DeleteEquipment(int id)
        {
            var equipment = await _context.Equipments.FindAsync(id);
            if (equipment == null)
                return NotFound();

            _context.Equipments.Remove(equipment);
            await _context.SaveChangesAsync();

            return NoContent();
        }

        [HttpGet("search")]
        public async Task<IActionResult> SearchEquipments([FromQuery] string searchTerm)
        {
            var equipments = await _context.Equipments
                .Include(e => e.SpecificUnit)
                    .ThenInclude(su => su.EquipmentCategory)
                .Include(e => e.CreatedBy)
                .Where(e => e.SerialNumber.Contains(searchTerm) || 
                           e.Make.Contains(searchTerm) || 
                           e.Model.Contains(searchTerm) ||
                           e.SpecificUnit.Name.Contains(searchTerm) ||
                           e.SpecificUnit.EquipmentCategory.Name.Contains(searchTerm))
                .ToListAsync();

            return Ok(equipments);
        }

        // New endpoint to get equipment by specific unit
        [HttpGet("byspecificunit/{specificUnitId}")]
        public async Task<IActionResult> GetEquipmentBySpecificUnit(int specificUnitId)
        {
            var equipments = await _context.Equipments
                .Include(e => e.SpecificUnit)
                    .ThenInclude(su => su.EquipmentCategory)
                .Include(e => e.CreatedBy)
                .Where(e => e.SpecificUnitId == specificUnitId)
                .ToListAsync();

            return Ok(equipments);
        }
    }
}