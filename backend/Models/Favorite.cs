namespace EventFlow.API.Models
{
    public class Favorite
    {
        public int Id { get; set; }

        public int ParticipantId { get; set; }

        public int EventId { get; set; }

        public DateTime CreatedAt { get; set; }
            = DateTime.UtcNow;

        // Navigation Properties

        public User Participant { get; set; } = null!;

        public Event Event { get; set; } = null!;
    }
}