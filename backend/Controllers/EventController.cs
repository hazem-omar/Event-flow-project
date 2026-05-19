using System.Security.Claims;
using EventFlow.API.DTOs.Event;
using EventFlow.API.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace EventFlow.API.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class EventController : ControllerBase
    {
        private readonly EventService _eventService;

        public EventController(EventService eventService)
        {
            _eventService = eventService;
        }

        // =========================
        // CREATE EVENT (ORGANIZER)
        // =========================
        // [HttpPost]
        // [Authorize(Roles = "Organizer")]
        // public async Task<IActionResult> Create(CreateEventDto dto)
        // {
        //     var organizerId = int.Parse(User.FindFirstValue(ClaimTypes.NameIdentifier));

        //     var result = await _eventService.CreateEventAsync(dto, organizerId);

        //     return Ok(result);
        // }
        [HttpPost]
        [Authorize(Roles = "Organizer")]
        public async Task<IActionResult> Create(
            [FromForm] CreateEventDto dto,
            IFormFile? image,
            IFormFile? attachment)
        {
            var organizerId = int.Parse(User.FindFirstValue(ClaimTypes.NameIdentifier));

            var result = await _eventService.CreateEventAsync(dto, organizerId, image, attachment);

            return Ok(result);
        }

        // =========================
        // UPDATE EVENT
        // =========================
        [HttpPut("{id}")]
        [Authorize(Roles = "Organizer")]
        public async Task<IActionResult> Update(int id, [FromForm] UpdateEventDto dto, IFormFile? image, IFormFile? attachment)
        {
            var organizerId = int.Parse(User.FindFirstValue(ClaimTypes.NameIdentifier));

            var result = await _eventService.UpdateEventAsync(id, dto, organizerId, image, attachment);

            return Ok(result);
        }

        // =========================
        // DELETE EVENT
        // =========================
        [HttpDelete("{id}")]
        [Authorize(Roles = "Organizer")]
        public async Task<IActionResult> Delete(int id)
        {
            var organizerId = int.Parse(User.FindFirstValue(ClaimTypes.NameIdentifier));

            var result = await _eventService.DeleteEventAsync(id, organizerId);

            return Ok(result);
        }

        // =========================
        // PUBLIC EVENTS
        // =========================
        [HttpGet]
        public async Task<IActionResult> GetApproved()
        {
            var result = await _eventService.GetApprovedEvents();
            return Ok(result);
        }

        // =========================
        // ORGANIZER EVENTS
        // =========================
        [HttpGet("organizer/my-events")]
        [Authorize(Roles = "Organizer")]
        public async Task<IActionResult> GetOrganizerEvents()
        {
            var organizerId = int.Parse(User.FindFirstValue(ClaimTypes.NameIdentifier));
            var result = await _eventService.GetOrganizerEvents(organizerId);
            return Ok(result);
        }

        // =========================
        // SEARCH EVENTS
        // =========================
        [HttpGet("search")]
        public async Task<IActionResult> Search(
            string? keyword,
            string? category,
            DateTime? date)
        {
            var result = await _eventService.SearchEvents(keyword, category, date);
            return Ok(result);
        }

        // =========================
        // GET BY ID
        // =========================
        [HttpGet("{id}")]
        public async Task<IActionResult> GetById(int id)
        {
            var result = await _eventService.GetEventById(id);

            if (result == null)
                return NotFound();

            return Ok(result);
        }
    }
}