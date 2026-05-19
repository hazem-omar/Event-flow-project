namespace EventFlow.API.DTOs.Review
{
    public class ReviewResponseDto
    {
        public string ParticipantName { get; set; } = string.Empty;

        public int Rating { get; set; }

        public string Comment { get; set; } = string.Empty;

        public DateTime CreatedAt { get; set; }
    }
}