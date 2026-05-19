using EventFlow.API.Data;
using EventFlow.API.DTOs.Ticket;
using EventFlow.API.Helpers;
using EventFlow.API.Models;
using Microsoft.EntityFrameworkCore;

namespace EventFlow.API.Services
{
    public class TicketService
    {
        private readonly ApplicationDbContext _context;
        private readonly NotificationService _notificationService;

        public TicketService(
            ApplicationDbContext context,
            NotificationService notificationService)
        {
            _context = context;
            _notificationService = notificationService;
        }

        // =========================
        // PURCHASE TICKET
        // =========================
        public async Task<object> PurchaseTicketAsync(int eventId, int participantId, int quantity)
        {
            using var transaction = await _context.Database.BeginTransactionAsync();

            var ev = await _context.Events
                .FirstOrDefaultAsync(e => e.Id == eventId);

            if (ev == null)
                return "Event not found";

            if (ev.Status != EventStatus.Approved)
                return "Event not available";

            if (ev.AvailableTickets < quantity)
                return "Not enough tickets available";

            var user = await _context.Users.FindAsync(participantId);

            if (user == null)
                return "User not found";

            // Decrease tickets safely
            ev.AvailableTickets -= quantity;

            var createdTickets = new List<Ticket>();

            for (int i = 0; i < quantity; i++)
            {
                var ticket = new Ticket
                {
                    EventId = eventId,
                    ParticipantId = participantId,
                    TicketCode = Guid.NewGuid().ToString("N"),
                    QrCodeUrl = string.Empty,
                    Price = ev.TicketPrice,
                    Status = TicketStatus.Active,
                    PurchaseDate = DateTime.UtcNow
                };
                ticket.QrCodeUrl = QrCodeHelper.GenerateQrCode(ticket.TicketCode);
                createdTickets.Add(ticket);
                _context.Tickets.Add(ticket);
            }

            await _context.SaveChangesAsync();
            await _notificationService.SendToUser(
                participantId,
                "Tickets booked successfully, check your Tickets.",
                eventId
            );

            await _notificationService.UpdateTicketCount(
                eventId,
                ev.AvailableTickets
            );
            await transaction.CommitAsync();

            return new
            {
                Quantity = quantity,
                TotalPrice = quantity * ev.TicketPrice,
                Tickets = createdTickets.Select(t => new { t.Id, t.TicketCode, t.QrCodeUrl }),
                EventTitle = ev.Title
            };
        }

        // =========================
        // GET MY TICKETS
        // =========================
        public async Task<List<Ticket>> GetMyTicketsAsync(int participantId)
        {
            return await _context.Tickets
                .Include(t => t.Event)
                .Where(t => t.ParticipantId == participantId)
                .ToListAsync();
        }

        // =========================
        // VALIDATE TICKET
        // =========================
        public async Task<string> ValidateTicketAsync(string ticketCode)
        {
            var ticket = await _context.Tickets
                .FirstOrDefaultAsync(t => t.TicketCode == ticketCode);

            if (ticket == null)
                return "Invalid ticket";

            if (ticket.Status != TicketStatus.Active)
                return "Ticket already used or cancelled";

            return "Valid ticket";
        }

        // =========================
        // MARK AS USED
        // =========================
        public async Task<string> MarkAsUsedAsync(string ticketCode)
        {
            var ticket = await _context.Tickets
                .FirstOrDefaultAsync(t => t.TicketCode == ticketCode);

            if (ticket == null)
                return "Invalid ticket";

            ticket.Status = TicketStatus.Used;

            await _context.SaveChangesAsync();

            return "Ticket marked as used";
        }
    }
}