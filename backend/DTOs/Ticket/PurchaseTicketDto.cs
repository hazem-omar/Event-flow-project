namespace EventFlow.API.DTOs.Ticket
{
    public class PurchaseTicketDto
    {
        public int EventId { get; set; }
        public int Quantity { get; set; } = 1;
    }
}