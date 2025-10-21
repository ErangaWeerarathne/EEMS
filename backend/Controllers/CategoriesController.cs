using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using EEMS.Data;
using EEMS.Models;

namespace EEMS.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class CategoriesController : ControllerBase
    {
        private readonly ApplicationDbContext _context;

        public CategoriesController(ApplicationDbContext context)
        {
            _context = context;
        }

        [HttpGet]
        public async Task<IActionResult> GetCategories()
        {
            var categories = await _context.EquipmentCategories
                .Include(c => c.SubCategories)
                .Where(c => c.ParentCategoryId == null)
                .ToListAsync();
                
            return Ok(categories);
        }

        [HttpGet("hierarchy")]
        public async Task<IActionResult> GetCategoryHierarchy()
        {
            var categories = await _context.EquipmentCategories
                .Include(c => c.SubCategories)
                .ThenInclude(sc => sc.SubCategories)
                .Where(c => c.ParentCategoryId == null)
                .ToListAsync();
                
            return Ok(categories);
        }
    }
}