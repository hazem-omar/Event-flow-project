using System.Security.Claims;
using EventFlow.API.DTOs.Ticket;
using EventFlow.API.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace EventFlow.API.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    [Authorize]
    public class TicketController : ControllerBase
    {
        private readonly TicketService _ticketService;

        public TicketController(TicketService ticketService)
        {
            _ticketService = ticketService;
        }

        // =========================
        // BUY TICKET
        // =========================
        [HttpPost("purchase")]
        public async Task<IActionResult> Purchase(PurchaseTicketDto dto)
        {
            var userId = int.Parse(User.FindFirstValue(ClaimTypes.NameIdentifier));

            var result = await _ticketService.PurchaseTicketAsync(dto.EventId, userId, dto.Quantity);

            return Ok(result);
        }

        // =========================
        // MY TICKETS
        // =========================
        [HttpGet("my")]
        public async Task<IActionResult> MyTickets()
        {
            var userId = int.Parse(User.FindFirstValue(ClaimTypes.NameIdentifier));

            var result = await _ticketService.GetMyTicketsAsync(userId);

            return Ok(result);
        }

        // =========================
        // VALIDATE TICKET (QR SCANNER)
        // =========================
        [HttpGet("validate/{code}")]
        [Authorize(Roles = "Admin,Organizer")]
        public async Task<IActionResult> Validate(string code)
        {
            var result = await _ticketService.ValidateTicketAsync(code);

            return Ok(result);
        }

        // =========================
        // MARK AS USED
        // =========================
        [HttpPost("use/{code}")]
        [Authorize(Roles = "Admin,Organizer")]
        public async Task<IActionResult> Use(string code)
        {
            var result = await _ticketService.MarkAsUsedAsync(code);

            return Ok(result);
        }
    }
}