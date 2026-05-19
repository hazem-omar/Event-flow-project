using EventFlow.API.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace EventFlow.API.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    [Authorize(Roles = "Admin")]
    public class AdminController : ControllerBase
    {
        private readonly AdminService _adminService;

        public AdminController(AdminService adminService)
        {
            _adminService = adminService;
        }

        // =========================
        // ORGANIZERS
        // =========================

        [HttpGet("organizers/pending")]
        public async Task<IActionResult> GetPendingOrganizers()
        {
            var organizers = await _adminService.GetPendingOrganizers();

            var result = organizers.Select(o => new
            {
                id = o.Id,
                fullName = o.FullName,
                email = o.Email,
                status = o.Status.ToString()
            });

            return Ok(result);
        }

        [HttpPost("organizers/approve/{id}")]
        public async Task<IActionResult> ApproveOrganizer(int id)
        {
            var result = await _adminService.ApproveOrganizer(id);

            if (!result)
                return NotFound("Organizer not found");

            return Ok("Approved");
        }

        [HttpPost("organizers/reject/{id}")]
        public async Task<IActionResult> RejectOrganizer(int id)
        {
            var result = await _adminService.RejectOrganizer(id);

            if (!result)
                return NotFound("Organizer not found");

            return Ok("Rejected");
        }

        // =========================
        // EVENTS
        // =========================

        [HttpGet("events/pending")]
        public async Task<IActionResult> GetPendingEvents()
        {
            var events = await _adminService.GetPendingEvents();

            var result = events.Select(e => new
            {
                id = e.Id,
                title = e.Title,
                description = e.Description,
                venue = e.Venue,
                category = e.Category,
                status = e.Status.ToString(),
                eventDate = e.EventDate,
                organizerId = e.OrganizerId,
                organizerName = e.Organizer != null
                    ? e.Organizer.FullName
                    : "Unknown Organizer"
            });

            return Ok(result);
        }

        [HttpPost("events/approve/{id}")]
        public async Task<IActionResult> ApproveEvent(int id)
        {
            var result = await _adminService.ApproveEvent(id);

            if (!result)
                return NotFound("Event not found");

            return Ok("Event Approved");
        }

        [HttpPost("events/reject/{id}")]
        public async Task<IActionResult> RejectEvent(int id)
        {
            var result = await _adminService.RejectEvent(id);

            if (!result)
                return NotFound("Event not found");

            return Ok("Event Rejected");
        }
    }
}