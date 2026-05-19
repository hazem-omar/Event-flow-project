using EventFlow.API.Data;
using EventFlow.API.Models;
using EventFlow.API.Repositories.Interfaces;
using Microsoft.EntityFrameworkCore;

namespace EventFlow.API.Repositories
{
    public class EventRepository : GenericRepository<Event>, IEventRepository
    {
        public EventRepository(ApplicationDbContext context) : base(context)
        {
        }

        public async Task<List<Event>> GetApprovedEventsAsync()
        {
            return await _context.Events
                .Include(e => e.Organizer)
                .Where(e => e.Status == EventStatus.Approved)
                .ToListAsync();
        }

        public async Task<List<Event>> GetOrganizerEventsAsync(int organizerId)
        {
            return await _context.Events
                .Include(e => e.Organizer)
                .Where(e => e.OrganizerId == organizerId)
                .OrderByDescending(e => e.CreatedAt)
                .ToListAsync();
        }
    }
}
