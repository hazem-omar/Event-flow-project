namespace EventFlow.API.Models
{
    public enum UserRole
    {
        Admin = 1,
        Organizer = 2,
        Participant = 3
    }

    public enum AccountStatus
    {
        Pending = 1,
        Approved = 2,
        Rejected = 3
    }

    public enum EventStatus
    {
        Pending = 1,
        Approved = 2,
        Rejected = 3
    }

    public enum TicketStatus
    {
        Active = 1,
        Cancelled = 2,
        Used = 3
    }
}