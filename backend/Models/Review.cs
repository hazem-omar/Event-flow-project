using System.ComponentModel.DataAnnotations;

namespace EventFlow.API.Models
{
    public class Review
    {
        public int Id { get; set; }

        public int ParticipantId { get; set; }

        public int EventId { get; set; }

        [Range(1, 5)]
        public int Rating { get; set; }

        [MaxLength(1000)]
        public string Comment { get; set; } = string.Empty;

        public DateTime CreatedAt { get; set; }
            = DateTime.UtcNow;

        // Navigation Properties

        public User Participant { get; set; } = null!;

        public Event Event { get; set; } = null!;
    }
}