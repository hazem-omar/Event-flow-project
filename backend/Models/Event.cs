using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace EventFlow.API.Models
{
    public class Event
    {
        public int Id { get; set; }

        [Required]
        public int OrganizerId { get; set; }

        [Required]
        [MaxLength(200)]
        public string Title { get; set; } = string.Empty;

        [Required]
        [MaxLength(2000)]
        public string Description { get; set; } = string.Empty;

        [Required]
        [MaxLength(300)]
        public string Venue { get; set; } = string.Empty;

        [Required]
        [MaxLength(100)]
        public string Category { get; set; } = string.Empty;

        public DateTime EventDate { get; set; }

        [Column(TypeName = "decimal(18,2)")]
        public decimal TicketPrice { get; set; }

        public int TotalTickets { get; set; }

        public int AvailableTickets { get; set; }

        public string? ImageUrl { get; set; }

        public EventStatus Status { get; set; }

        public DateTime CreatedAt { get; set; }
            = DateTime.UtcNow;

        public DateTime? UpdatedAt { get; set; }

        // Navigation Properties

        public User Organizer { get; set; } = null!;

        public ICollection<Ticket> Tickets { get; set; }
            = new List<Ticket>();

        public ICollection<Favorite> Favorites { get; set; }
            = new List<Favorite>();

        public ICollection<Review> Reviews { get; set; }
            = new List<Review>();

        public ICollection<Attachment> Attachments { get; set; }
            = new List<Attachment>();

        public ICollection<Notification> Notifications { get; set; }
            = new List<Notification>();
    }
}