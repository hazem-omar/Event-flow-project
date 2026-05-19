using EventFlow.API.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace EventFlow.API.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    [Authorize(Roles = "Organizer")]
    public class AttachmentController : ControllerBase
    {
        private readonly AttachmentService _service;

        public AttachmentController(AttachmentService service)
        {
            _service = service;
        }

        [HttpPost("{eventId}")]
        public async Task<IActionResult> Upload(int eventId, IFormFile file)
        {
            var result = await _service.UploadAttachmentAsync(eventId, file);
            return Ok(result);
        }
    }
}