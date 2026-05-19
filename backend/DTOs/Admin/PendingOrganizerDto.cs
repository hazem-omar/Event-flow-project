namespace EventFlow.API.DTOs.Admin
{
    public class PendingOrganizerDto
    {
        public int Id { get; set; }

        public string FullName { get; set; } = string.Empty;

        public string Email { get; set; } = string.Empty;
    }
}