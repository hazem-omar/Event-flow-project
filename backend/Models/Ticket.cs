using System.ComponentModel.DataAnnotations.Schema;

namespace EventFlow.API.Models
{
    public class Ticket
    {
        public int Id { get; set; }

        public int EventId { get; set; }

        public int ParticipantId { get; set; }

        public string TicketCode { get; set; } = string.Empty;

        public string QrCodeUrl { get; set; } = string.Empty;

        [Column(TypeName = "decimal(18,2)")]
        public decimal Price { get; set; }

        public TicketStatus Status { get; set; }

        public DateTime PurchaseDate { get; set; }
            = DateTime.UtcNow;

        // Navigation Properties

        public Event Event { get; set; } = null!;

        public User Participant { get; set; } = null!;
    }
}