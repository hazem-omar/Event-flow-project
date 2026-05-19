using EventFlow.API.Data;
using EventFlow.API.DTOs.Event;
using EventFlow.API.Models;
using EventFlow.API.Helpers;
using Microsoft.EntityFrameworkCore;
using EventFlow.API.Repositories.Interfaces;

namespace EventFlow.API.Services
{
    public class EventService
    {
        private readonly ApplicationDbContext _context;
        private readonly IEventRepository _eventRepository;
        private readonly NotificationService _notificationService;

        public EventService(ApplicationDbContext context, NotificationService notificationService, IEventRepository eventRepository)
        {
            _context = context;
            _notificationService = notificationService;
            _eventRepository = eventRepository;
        }

        // =========================
        // CREATE EVENT
        // =========================
        // public async Task<string> CreateEventAsync(CreateEventDto dto, int organizerId)
        // {
        //     var user = await _context.Users.FindAsync(organizerId);

        //     if (user == null || user.Role != UserRole.Organizer)
        //         return "Unauthorized";

        //     if (user.Status != AccountStatus.Approved)
        //         return "Organizer not approved";

        //     var ev = new Event
        //     {
        //         Title = dto.Title,
        //         Description = dto.Description,
        //         Venue = dto.Venue,
        //         Category = dto.Category,
        //         EventDate = DateTime.SpecifyKind(dto.EventDate, DateTimeKind.Utc),
        //         TicketPrice = dto.TicketPrice,
        //         TotalTickets = dto.TotalTickets,
        //         AvailableTickets = dto.TotalTickets,
        //         OrganizerId = organizerId,
        //         Status = EventStatus.Pending
        //     };

        //     _context.Events.Add(ev);
        //     await _context.SaveChangesAsync();

        //     return "Event created and pending approval";
        // }
    public async Task<string> CreateEventAsync(CreateEventDto dto, int organizerId, IFormFile? image, IFormFile? attachment = null)
    {
        var user = await _context.Users.FindAsync(organizerId);

        if (user == null || user.Role != UserRole.Organizer)
            return "Unauthorized";

        if (user.Status != AccountStatus.Approved)
            return "Organizer not approved";

        string? imagePath = null;

        if (image != null)
        {
            imagePath = await FileStorageHelper.SaveFileAsync(image, "Images");
        }

        var ev = new Event
        {
            Title = dto.Title,
            Description = dto.Description,
            Venue = dto.Venue,
            Category = dto.Category,
            EventDate = DateTime.SpecifyKind(dto.EventDate, DateTimeKind.Utc),
            TicketPrice = dto.TicketPrice,
            TotalTickets = dto.TotalTickets,
            AvailableTickets = dto.TotalTickets,
            OrganizerId = organizerId,
            Status = EventStatus.Pending,
            ImageUrl = imagePath
        };

        _context.Events.Add(ev);
        await _context.SaveChangesAsync();

        if (attachment != null)
        {
            var attachmentPath = await FileStorageHelper.SaveFileAsync(attachment, "Attachments");
            _context.Attachments.Add(new Attachment
            {
                EventId = ev.Id,
                FileName = attachment.FileName,
                FileUrl = attachmentPath
            });
            await _context.SaveChangesAsync();
        }

        await _notificationService.BroadcastEventUpdate("EventCreated");

        return "Event created and pending approval";
    }


        // =========================
        // UPDATE EVENT
        // =========================
        public async Task<string> UpdateEventAsync(int id, UpdateEventDto dto, int organizerId, IFormFile? image = null, IFormFile? attachment = null)
        {
            var ev = await _context.Events.FindAsync(id);

            if (ev == null)
                return "Event not found";

            if (ev.OrganizerId != organizerId)
                return "Unauthorized";

            ev.Title = dto.Title;
            ev.Description = dto.Description;
            ev.Venue = dto.Venue;
            ev.Category = dto.Category;
            ev.EventDate = DateTime.SpecifyKind(dto.EventDate, DateTimeKind.Utc);
            ev.TicketPrice = dto.TicketPrice;
            ev.TotalTickets = dto.TotalTickets;

            if (image != null)
            {
                ev.ImageUrl = await FileStorageHelper.SaveFileAsync(image, "Images");
            }

            if (attachment != null)
            {
                var attachmentPath = await FileStorageHelper.SaveFileAsync(attachment, "Attachments");
                _context.Attachments.Add(new Attachment
                {
                    EventId = ev.Id,
                    FileName = attachment.FileName,
                    FileUrl = attachmentPath
                });
            }

            ev.UpdatedAt = DateTime.UtcNow;

            await _context.SaveChangesAsync();

            await _notificationService.NotifyEventParticipants(ev.Id, $"Event '{ev.Title}' was updated by organizer");
            await _notificationService.BroadcastEventUpdate("EventUpdated");

            return "Event updated";
        }

        // =========================
        // DELETE EVENT
        // =========================
        public async Task<string> DeleteEventAsync(int id, int organizerId)
        {
            var ev = await _context.Events.FindAsync(id);

            if (ev == null)
                return "Event not found";

            if (ev.OrganizerId != organizerId)
                return "Unauthorized";

            _context.Events.Remove(ev);
            await _context.SaveChangesAsync();

            await _notificationService.BroadcastEventUpdate("EventDeleted");

            return "Event deleted";
        }

        // =========================
        // GET ALL APPROVED EVENTS (PUBLIC)
        // =========================
        public async Task<List<Event>> GetApprovedEvents()
        {
            return await _eventRepository.GetApprovedEventsAsync();
        }

        // =========================
        // GET ORGANIZER EVENTS
        // =========================
        public async Task<List<Event>> GetOrganizerEvents(int organizerId)
        {
            return await _eventRepository.GetOrganizerEventsAsync(organizerId);
        }

        // =========================
        // SEARCH EVENTS
        // =========================
        public async Task<List<Event>> SearchEvents(string? keyword, string? category, DateTime? date)
        {
            var query = _context.Events
                .Include(e => e.Organizer)
                .Where(e => e.Status == EventStatus.Approved)
                .AsQueryable();

            if (!string.IsNullOrEmpty(keyword))
            {
                query = query.Where(e =>
                    e.Title.Contains(keyword) ||
                    e.Description.Contains(keyword) ||
                    e.Venue.Contains(keyword));
            }

            if (!string.IsNullOrEmpty(category))
            {
                query = query.Where(e => e.Category == category);
            }

            if (date.HasValue)
            {
                query = query.Where(e => e.EventDate.Date == date.Value.Date);
            }

            return await query.ToListAsync();
        }

        // =========================
        // GET EVENT BY ID
        // =========================
        public async Task<Event?> GetEventById(int id)
        {
            return await _context.Events
                .Include(e => e.Organizer)
                .Include(e => e.Attachments)
                .FirstOrDefaultAsync(e => e.Id == id && e.Status == EventStatus.Approved);
        }
    }
}