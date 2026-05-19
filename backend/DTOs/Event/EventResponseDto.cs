namespace EventFlow.API.DTOs.Event
{
    public class EventResponseDto
    {
        public int Id { get; set; }

        public string Title { get; set; } = string.Empty;

        public string Description { get; set; } = string.Empty;

        public string Venue { get; set; } = string.Empty;

        public string Category { get; set; } = string.Empty;

        public DateTime EventDate { get; set; }

        public decimal TicketPrice { get; set; }

        public int TotalTickets { get; set; }

        public int AvailableTickets { get; set; }

        public string? ImageUrl { get; set; }

        public string OrganizerName { get; set; } = string.Empty;
    }
}