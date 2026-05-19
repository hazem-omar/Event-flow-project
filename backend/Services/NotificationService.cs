using Microsoft.EntityFrameworkCore;
using EventFlow.API.Data;
using EventFlow.API.Hubs;
using EventFlow.API.Models;
using Microsoft.AspNetCore.SignalR;

namespace EventFlow.API.Services
{
    public class NotificationService
    {
        private readonly IHubContext<NotificationHub> _hub;
        private readonly ApplicationDbContext _context;

        public NotificationService(
            IHubContext<NotificationHub> hub,
            ApplicationDbContext context)
        {
            _hub = hub;
            _context = context;
        }

        // Send notification to ONE user
        public async Task SendToUser(int userId, string message, int eventId)
        {
            var notification = new Notification
            {
                ParticipantId = userId,
                EventId = eventId,
                Message = message,
                CreatedAt = DateTime.UtcNow
            };

            _context.Notifications.Add(notification);
            await _context.SaveChangesAsync();

            await _hub.Clients
                .Group(userId.ToString())
                .SendAsync("ReceiveNotification", message);
        }

        // Broadcast event update to ALL users
        public async Task BroadcastEventUpdate(string message)
        {
            await _hub.Clients
                .All
                .SendAsync(message, new { success = true });
        }

        public async Task NotifyEventParticipants(int eventId, string message)
        {
            var participantIds = await _context.Tickets
                .Where(t => t.EventId == eventId)
                .Select(t => t.ParticipantId)
                .Distinct()
                .ToListAsync();

            foreach (var participantId in participantIds)
            {
                await SendToUser(participantId, message, eventId);
            }
        }

        // Live ticket update (event room)
        public async Task UpdateTicketCount(int eventId, int availableTickets)
        {
            await _hub.Clients
                .Group($"event_{eventId}")
                .SendAsync("TicketUpdated", availableTickets);
        }
    }
}