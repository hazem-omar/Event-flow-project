using EventFlow.API.Data;
using EventFlow.API.Helpers;
using EventFlow.API.Models;

namespace EventFlow.API.Services
{
    public class AttachmentService
    {
        private readonly ApplicationDbContext _context;

        public AttachmentService(ApplicationDbContext context)
        {
            _context = context;
        }

        public async Task<string> UploadAttachmentAsync(int eventId, IFormFile file)
        {
            var path = await FileStorageHelper.SaveFileAsync(file, "Attachments");

            var attachment = new Attachment
            {
                EventId = eventId,
                FileName = file.FileName,
                FileUrl = path
            };

            _context.Attachments.Add(attachment);
            await _context.SaveChangesAsync();

            return path;
        }
    }
}