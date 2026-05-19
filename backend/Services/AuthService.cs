using EventFlow.API.Data;
using EventFlow.API.DTOs.Auth;
using EventFlow.API.Helpers;
using EventFlow.API.Hubs;
using Microsoft.AspNetCore.SignalR;
using EventFlow.API.Models;
using Microsoft.EntityFrameworkCore;

namespace EventFlow.API.Services
{
    public class AuthService
    {
        private readonly ApplicationDbContext _context;
        private readonly TokenService _tokenService;
        private readonly IHubContext<NotificationHub> _hubContext;

        public AuthService(ApplicationDbContext context, TokenService tokenService, IHubContext<NotificationHub> hubContext)
        {
            _context = context;
            _tokenService = tokenService;
            _hubContext = hubContext;
        }

        public async Task<string> RegisterAsync(RegisterDto dto)
        {
            var exists = await _context.Users
                .AnyAsync(x => x.Email == dto.Email);

            if (exists)
                return "Email already exists";

            if (!Enum.TryParse<UserRole>(dto.Role, true, out var parsedRole))
                return "Invalid role";

            var user = new User
            {
                FullName = dto.FullName,
                Email = dto.Email,
                PasswordHash = PasswordHasher.Hash(dto.Password),
                Role = parsedRole,
                Status = parsedRole == UserRole.Organizer
                    ? AccountStatus.Pending
                    : AccountStatus.Approved
            };

            _context.Users.Add(user);
            await _context.SaveChangesAsync();

            if (user.Role == UserRole.Organizer && user.Status == AccountStatus.Pending)
            {
                await _hubContext.Clients.All.SendAsync("PendingOrganizerCreated", new { id = user.Id });
            }

            return "Registered successfully";
        }

        public async Task<object?> LoginAsync(LoginDto dto)
        {
            var user = await _context.Users
                .FirstOrDefaultAsync(x => x.Email == dto.Email);

            if (user == null)
                return null;

            if (!PasswordHasher.Verify(dto.Password, user.PasswordHash))
                return null;

            if (user.Status == AccountStatus.Pending)
                return "Account not approved yet";

            var token = _tokenService.CreateToken(user);

            return new
            {
                Token = token,
                Role = user.Role.ToString(),
                FullName = user.FullName
            };
        }
    }
}