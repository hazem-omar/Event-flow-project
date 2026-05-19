using EventFlow.API.Data;
using EventFlow.API.Hubs;
using Microsoft.AspNetCore.SignalR;
using EventFlow.API.Models;
using Microsoft.EntityFrameworkCore;

namespace EventFlow.API.Services
{
    public class AdminService
    {
        private readonly ApplicationDbContext _context;
        private readonly IHubContext<NotificationHub> _hubContext;

        public AdminService(ApplicationDbContext context, IHubContext<NotificationHub> hubContext)
        {
            _context = context;
            _hubContext = hubContext;
        }

        // =========================
        // GET PENDING ORGANIZERS
        // =========================
        public async Task<List<User>> GetPendingOrganizers()
        {
            return await _context.Users
                .Where(u => u.Role == UserRole.Organizer
                         && u.Status == AccountStatus.Pending)
                .ToListAsync();
        }

        // APPROVE ORGANIZER
        public async Task<bool> ApproveOrganizer(int id)
        {
            var user = await _context.Users.FindAsync(id);

            if (user == null) return false;

            user.Status = AccountStatus.Approved;

            await _context.SaveChangesAsync();
            await _hubContext.Clients.All.SendAsync("OrganizerUpdated", new { id = user.Id, status = user.Status.ToString() });
            return true;
        }

        // REJECT ORGANIZER
        public async Task<bool> RejectOrganizer(int id)
        {
            var user = await _context.Users.FindAsync(id);

            if (user == null) return false;

            user.Status = AccountStatus.Rejected;

            await _context.SaveChangesAsync();
            await _hubContext.Clients.All.SendAsync("OrganizerUpdated", new { id = user.Id, status = user.Status.ToString() });
            return true;
        }

        // =========================
        // GET PENDING EVENTS
        // =========================
        public async Task<List<Event>> GetPendingEvents()
        {
            return await _context.Events
                .Include(e => e.Organizer)
                .Where(e => e.Status == EventStatus.Pending)
                .ToListAsync();
        }

        // APPROVE EVENT
        public async Task<bool> ApproveEvent(int id)
        {
            var ev = await _context.Events.FindAsync(id);

            if (ev == null) return false;

            ev.Status = EventStatus.Approved;

            await _context.SaveChangesAsync();

            await _hubContext.Clients.All.SendAsync("EventApproved", new { id = ev.Id });

            return true;
        }

        // REJECT EVENT
        public async Task<bool> RejectEvent(int id)
        {
            var ev = await _context.Events.FindAsync(id);

            if (ev == null) return false;

            ev.Status = EventStatus.Rejected;

            await _context.SaveChangesAsync();

            await _hubContext.Clients.All.SendAsync("EventRejected", new { id = ev.Id });

            return true;
        }
    }
}