using EventFlow.API.Data;
using EventFlow.API.DTOs.Review;
using EventFlow.API.Models;
using Microsoft.EntityFrameworkCore;

namespace EventFlow.API.Services
{
    public class ReviewService
    {
        private readonly ApplicationDbContext _context;

        public ReviewService(ApplicationDbContext context)
        {
            _context = context;
        }

        public async Task<string> AddReview(CreateReviewDto dto, int userId)
        {
            var hasTicket = await _context.Tickets
                .AnyAsync(t => t.EventId == dto.EventId && t.ParticipantId == userId);

            if (!hasTicket)
                return "You must purchase ticket first";

            var eventEntity = await _context.Events.FirstOrDefaultAsync(e => e.Id == dto.EventId);

            if (eventEntity == null)
                return "Event not found";

            if (eventEntity.EventDate > DateTime.UtcNow)
                return "You can review after the event ends";

            var review = new Review
            {
                EventId = dto.EventId,
                ParticipantId = userId,
                Rating = dto.Rating,
                Comment = dto.Comment
            };

            _context.Reviews.Add(review);
            await _context.SaveChangesAsync();

            return "Review added";
        }

        public async Task<List<ReviewResponseDto>> GetEventReviews(int eventId)
        {
            return await _context.Reviews
                .Include(r => r.Participant)
                .Where(r => r.EventId == eventId)
                .OrderByDescending(r => r.CreatedAt)
                .Select(r => new ReviewResponseDto
                {
                    ParticipantName = r.Participant.FullName,
                    Rating = r.Rating,
                    Comment = r.Comment,
                    CreatedAt = r.CreatedAt
                })
                .ToListAsync();
        }

        public async Task<List<object>> GetParticipantReviews(int userId)
        {
            return await _context.Reviews
                .Include(r => r.Event)
                .Where(r => r.ParticipantId == userId)
                .OrderByDescending(r => r.CreatedAt)
                .Select(r => new
                {
                    r.EventId,
                    EventTitle = r.Event.Title,
                    r.Rating,
                    r.Comment,
                    r.CreatedAt
                })
                .Cast<object>()
                .ToListAsync();
        }
    }
}