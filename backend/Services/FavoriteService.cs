using EventFlow.API.Data;
using EventFlow.API.Models;
using Microsoft.EntityFrameworkCore;

namespace EventFlow.API.Services
{
    public class FavoriteService
    {
        private readonly ApplicationDbContext _context;

        public FavoriteService(ApplicationDbContext context)
        {
            _context = context;
        }

        public async Task<string> ToggleFavorite(int eventId, int userId)
        {
            var existing = await _context.Favorites
                .FirstOrDefaultAsync(f => f.EventId == eventId && f.ParticipantId == userId);

            if (existing != null)
            {
                _context.Favorites.Remove(existing);
                await _context.SaveChangesAsync();
                return "Removed from favorites";
            }

            var fav = new Favorite
            {
                EventId = eventId,
                ParticipantId = userId
            };

            _context.Favorites.Add(fav);
            await _context.SaveChangesAsync();

            return "Added to favorites";
        }

        public async Task<List<Event>> GetFavorites(int userId)
        {
            return await _context.Favorites
                .Where(f => f.ParticipantId == userId)
                .Include(f => f.Event)
                .Select(f => f.Event)
                .ToListAsync();
        }
    }
}