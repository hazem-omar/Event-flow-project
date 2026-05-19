namespace EventFlow.API.DTOs.Ticket
{
    public class TicketResponseDto
    {
        public int TicketId { get; set; }

        public string TicketCode { get; set; } = string.Empty;

        public string QrCodeUrl { get; set; } = string.Empty;

        public string EventTitle { get; set; } = string.Empty;

        public DateTime EventDate { get; set; }

        public decimal Price { get; set; }
    }
}