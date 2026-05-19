using Microsoft.AspNetCore.SignalR;

namespace EventFlow.API.Hubs
{
    public class NotificationHub : Hub
    {
        // User joins their own group (by userId)
        public async Task JoinUserGroup(string userId)
        {
            await Groups.AddToGroupAsync(Context.ConnectionId, userId);
        }

        public async Task LeaveUserGroup(string userId)
        {
            await Groups.RemoveFromGroupAsync(Context.ConnectionId, userId);
        }
        public async Task JoinEventRoom(string eventId)
        {
            await Groups.AddToGroupAsync(Context.ConnectionId, $"event_{eventId}");
        }
    }
}