namespace EventFlow.API.DTOs.Event
{
    public class UpdateEventDto
    {
        public string Title { get; set; } = string.Empty;

        public string Description { get; set; } = string.Empty;

        public string Venue { get; set; } = string.Empty;

        public string Category { get; set; } = string.Empty;

        public DateTime EventDate { get; set; }

        public decimal TicketPrice { get; set; }

        public int TotalTickets { get; set; }
    }
}