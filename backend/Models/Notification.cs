namespace EventFlow.API.Models
{
    public class Notification
    {
        public int Id { get; set; }

        public int ParticipantId { get; set; }

        public int EventId { get; set; }

        public string Message { get; set; } = string.Empty;

        public bool IsRead { get; set; } = false;

        public DateTime CreatedAt { get; set; }
            = DateTime.UtcNow;

        // Navigation Properties

        public User Participant { get; set; } = null!;

        public Event Event { get; set; } = null!;
    }
}