namespace EventFlow.API.Models
{
    public class Attachment
    {
        public int Id { get; set; }

        public int EventId { get; set; }

        public string FileName { get; set; } = string.Empty;

        public string FileUrl { get; set; } = string.Empty;

        public DateTime UploadedAt { get; set; }
            = DateTime.UtcNow;

        // Navigation Property

        public Event Event { get; set; } = null!;
    }
}