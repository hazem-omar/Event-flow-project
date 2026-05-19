using System.ComponentModel.DataAnnotations;

namespace EventFlow.API.Models
{
    public class User
    {
        public int Id { get; set; }

        [Required]
        [MaxLength(100)]
        public string FullName { get; set; } = string.Empty;

        [Required]
        [MaxLength(100)]
        [EmailAddress]
        public string Email { get; set; } = string.Empty;

        [Required]
        public string PasswordHash { get; set; } = string.Empty;

        public string? ProfileImageUrl { get; set; }

        public UserRole Role { get; set; }

        public AccountStatus Status { get; set; }

        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

        // Navigation Properties

        // Organizer Events
        public ICollection<Event> OrganizedEvents { get; set; }
            = new List<Event>();

        // Participant Tickets
        public ICollection<Ticket> Tickets { get; set; }
            = new List<Ticket>();

        public ICollection<Favorite> Favorites { get; set; }
            = new List<Favorite>();

        public ICollection<Review> Reviews { get; set; }
            = new List<Review>();

        public ICollection<Notification> Notifications { get; set; }
            = new List<Notification>();
    }
}