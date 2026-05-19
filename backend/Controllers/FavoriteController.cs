using System.Security.Claims;
using EventFlow.API.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace EventFlow.API.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    [Authorize]
    public class FavoriteController : ControllerBase
    {
        private readonly FavoriteService _service;

        public FavoriteController(FavoriteService service)
        {
            _service = service;
        }

        [HttpPost("{eventId}")]
        public async Task<IActionResult> Toggle(int eventId)
        {
            var userId = int.Parse(User.FindFirstValue(ClaimTypes.NameIdentifier));

            var result = await _service.ToggleFavorite(eventId, userId);

            return Ok(result);
        }

        [HttpGet]
        public async Task<IActionResult> GetMyFavorites()
        {
            var userId = int.Parse(User.FindFirstValue(ClaimTypes.NameIdentifier));

            var result = await _service.GetFavorites(userId);

            return Ok(result);
        }
    }
}