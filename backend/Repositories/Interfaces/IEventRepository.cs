using EventFlow.API.Models;

namespace EventFlow.API.Repositories.Interfaces
{
    public interface IEventRepository : IGenericRepository<Event>
    {
        Task<List<Event>> GetApprovedEventsAsync();
        Task<List<Event>> GetOrganizerEventsAsync(int organizerId);
    }
}
