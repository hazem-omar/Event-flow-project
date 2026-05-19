using System.Security.Claims;
using EventFlow.API.DTOs.Review;
using EventFlow.API.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace EventFlow.API.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class ReviewController : ControllerBase
    {
        private readonly ReviewService _service;

        public ReviewController(ReviewService service)
        {
            _service = service;
        }

        [HttpPost]
        [Authorize]
        public async Task<IActionResult> Add(CreateReviewDto dto)
        {
            var userId = int.Parse(User.FindFirstValue(ClaimTypes.NameIdentifier));

            var result = await _service.AddReview(dto, userId);

            return Ok(result);
        }

        [HttpGet("{eventId}")]
        public async Task<IActionResult> Get(int eventId)
        {
            var result = await _service.GetEventReviews(eventId);
            return Ok(result);
        }

        [HttpGet("my-reviews")]
        [Authorize]
        public async Task<IActionResult> MyReviews()
        {
            var userId = int.Parse(User.FindFirstValue(ClaimTypes.NameIdentifier));
            var result = await _service.GetParticipantReviews(userId);
            return Ok(result);
        }
    }
}