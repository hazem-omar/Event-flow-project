namespace EventFlow.API.DTOs.Admin
{
    public class PendingEventDto
    {
        public int Id { get; set; }

        public string Title { get; set; } = string.Empty;

        public string OrganizerName { get; set; } = string.Empty;

        public DateTime EventDate { get; set; }
    }
}