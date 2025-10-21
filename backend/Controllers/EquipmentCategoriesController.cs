using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using EEMS.Data;
using EEMS.Models;
using Microsoft.AspNetCore.Authorization;

namespace EEMS.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    [Authorize]
    public class EquipmentCategoriesController : ControllerBase
    {
        private readonly ApplicationDbContext _context;

        public EquipmentCategoriesController(ApplicationDbContext context)
        {
            _context = context;
        }

        [HttpGet]
        public async Task<IActionResult> GetCategories()
        {
            var categories = await _context.EquipmentCategories
                .Include(c => c.SubCategories)
                .Where(c => c.ParentCategoryId == null) // Get only main categories
                .ToListAsync();
                
            return Ok(categories);
        }

        [HttpGet("hierarchy")]
        public async Task<IActionResult> GetCategoryHierarchy()
        {
            var categories = await _context.EquipmentCategories
                .Include(c => c.SubCategories)
                    .ThenInclude(sc => sc.SubCategories)
                        .ThenInclude(sct => sct.SubCategories)
                .Include(c => c.SpecificUnits)
                .Where(c => c.ParentCategoryId == null)
                .ToListAsync();
                
            return Ok(categories);
        }

        [HttpGet("main")]
        public async Task<IActionResult> GetMainCategories()
        {
            var mainCategories = await _context.EquipmentCategories
                .Where(c => c.Level == 1)
                .ToListAsync();
                
            return Ok(mainCategories);
        }

        [HttpGet("subcategories/{mainCategoryId}")]
        public async Task<IActionResult> GetSubCategories(int mainCategoryId)
        {
            var subCategories = await _context.EquipmentCategories
                .Where(c => c.ParentCategoryId == mainCategoryId && c.Level == 2)
                .ToListAsync();
                
            return Ok(subCategories);
        }

        [HttpGet("equipmenttypes/{subCategoryId}")]
        public async Task<IActionResult> GetEquipmentTypes(int subCategoryId)
        {
            var equipmentTypes = await _context.EquipmentCategories
                .Where(c => c.ParentCategoryId == subCategoryId && c.Level == 3)
                .ToListAsync();
                
            return Ok(equipmentTypes);
        }

        [HttpGet("subequipment/{equipmentTypeId}")]
        public async Task<IActionResult> GetSubEquipment(int equipmentTypeId)
        {
            var subEquipment = await _context.EquipmentCategories
                .Where(c => c.ParentCategoryId == equipmentTypeId && c.Level == 4)
                .ToListAsync();
                
            return Ok(subEquipment);
        }

        [HttpGet("specificunits/{subEquipmentId}")]
        public async Task<IActionResult> GetSpecificUnits(int subEquipmentId)
        {
            var specificUnits = await _context.SpecificUnits
                .Where(su => su.EquipmentCategoryId == subEquipmentId)
                .ToListAsync();
                
            return Ok(specificUnits);
        }

        // Seed initial data endpoint (for development)
        [HttpPost("seed")]
        [Authorize(Roles = "Admin")]
        public async Task<IActionResult> SeedCategories()
        {
            try
            {
                await SeedEquipmentCategories();
                return Ok(new { message = "Equipment categories seeded successfully" });
            }
            catch (Exception ex)
            {
                return BadRequest(new { message = $"Error seeding categories: {ex.Message}" });
            }
        }

        private async Task SeedEquipmentCategories()
        {
            // Check if categories already exist
            if (await _context.EquipmentCategories.AnyAsync())
            {
                return; // Already seeded
            }

            // Main Categories (Level 1)
            var electronicTelecom = new EquipmentCategory 
            { 
                Name = "Electronic and Telecommunication", 
                Level = 1,
                Description = "Electronic and Telecommunication Systems"
            };
            var powerUtility = new EquipmentCategory 
            { 
                Name = "Power & Utility", 
                Level = 1,
                Description = "Power and Utility Systems"
            };
            var fleetWeapon = new EquipmentCategory 
            { 
                Name = "Fleet & Weapon Engineering", 
                Level = 1,
                Description = "Fleet and Weapon Engineering Systems"
            };

            _context.EquipmentCategories.AddRange(electronicTelecom, powerUtility, fleetWeapon);
            await _context.SaveChangesAsync();

            // Sub Categories for Electronic and Telecommunication (Level 2)
            var commEwSystems = new EquipmentCategory 
            { 
                Name = "Communication and EW Systems", 
                Level = 2,
                ParentCategoryId = electronicTelecom.Id,
                Description = "Communication and Electronic Warfare Systems"
            };
            var navigationalSystems = new EquipmentCategory 
            { 
                Name = "Navigational Aids & Surveillance Sensors/Equipment/Systems", 
                Level = 2,
                ParentCategoryId = electronicTelecom.Id,
                Description = "Navigational and Surveillance Systems"
            };
            var generalElectronic = new EquipmentCategory 
            { 
                Name = "General Electronic Systems", 
                Level = 2,
                ParentCategoryId = electronicTelecom.Id,
                Description = "General Electronic Systems"
            };
            var telecomData = new EquipmentCategory 
            { 
                Name = "Telecommunication and Data communication Equipment/Systems", 
                Level = 2,
                ParentCategoryId = electronicTelecom.Id,
                Description = "Telecommunication and Data Communication Systems"
            };
            var towerDetails = new EquipmentCategory 
            { 
                Name = "TOWER DETAILS", 
                Level = 2,
                ParentCategoryId = electronicTelecom.Id,
                Description = "Tower Details"
            };

            _context.EquipmentCategories.AddRange(commEwSystems, navigationalSystems, generalElectronic, telecomData, towerDetails);
            await _context.SaveChangesAsync();

            // Equipment Types for Communication and EW Systems (Level 3)
            var rfCommunication = new EquipmentCategory 
            { 
                Name = "RF communication", 
                Level = 3,
                ParentCategoryId = commEwSystems.Id,
                Description = "Radio Frequency Communication"
            };
            var groundToAir = new EquipmentCategory 
            { 
                Name = "Ground to Air VHF communication", 
                Level = 3,
                ParentCategoryId = commEwSystems.Id,
                Description = "Ground to Air VHF Communication"
            };
            var gmdss = new EquipmentCategory 
            { 
                Name = "GMDSS communication equipments", 
                Level = 3,
                ParentCategoryId = commEwSystems.Id,
                Description = "GMDSS Communication Equipment"
            };

            _context.EquipmentCategories.AddRange(rfCommunication, groundToAir, gmdss);
            await _context.SaveChangesAsync();

            // Sub Equipment for RF Communication (Level 4)
            var hfCommunication = new EquipmentCategory 
            { 
                Name = "HF Communication", 
                Level = 4,
                ParentCategoryId = rfCommunication.Id,
                Description = "High Frequency Communication"
            };
            var vhfCommunication = new EquipmentCategory 
            { 
                Name = "VHF Communication", 
                Level = 4,
                ParentCategoryId = rfCommunication.Id,
                Description = "Very High Frequency Communication"
            };
            var uhfCommunication = new EquipmentCategory 
            { 
                Name = "UHF Communication", 
                Level = 4,
                ParentCategoryId = rfCommunication.Id,
                Description = "Ultra High Frequency Communication"
            };

            _context.EquipmentCategories.AddRange(hfCommunication, vhfCommunication, uhfCommunication);
            await _context.SaveChangesAsync();

            // Specific Units for VHF Communication
            var fixedRepeater = new SpecificUnit 
            { 
                Name = "Fixed Repeater", 
                EquipmentCategoryId = vhfCommunication.Id,
                SerialNumberPrefix = "VHF-FR"
            };
            var mobileRepeater = new SpecificUnit 
            { 
                Name = "Mobile Repeater", 
                EquipmentCategoryId = vhfCommunication.Id,
                SerialNumberPrefix = "VHF-MR"
            };
            var baseStation = new SpecificUnit 
            { 
                Name = "Base Station com set", 
                EquipmentCategoryId = vhfCommunication.Id,
                SerialNumberPrefix = "VHF-BS"
            };
            var manPack = new SpecificUnit 
            { 
                Name = "Man Pack", 
                EquipmentCategoryId = vhfCommunication.Id,
                SerialNumberPrefix = "VHF-MP"
            };
            var handHeld = new SpecificUnit 
            { 
                Name = "Hand Held com set", 
                EquipmentCategoryId = vhfCommunication.Id,
                SerialNumberPrefix = "VHF-HH"
            };

            _context.SpecificUnits.AddRange(fixedRepeater, mobileRepeater, baseStation, manPack, handHeld);
            await _context.SaveChangesAsync();

            // Add more seed data as needed for other categories...
        }
    }
}