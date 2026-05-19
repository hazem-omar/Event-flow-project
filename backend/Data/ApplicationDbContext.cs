using EventFlow.API.Models;
using Microsoft.EntityFrameworkCore;

namespace EventFlow.API.Data
{
    public class ApplicationDbContext : DbContext
    {
        public ApplicationDbContext(DbContextOptions<ApplicationDbContext> options)
            : base(options)
        {
        }

        // Tables

        public DbSet<User> Users { get; set; }

        public DbSet<Event> Events { get; set; }

        public DbSet<Ticket> Tickets { get; set; }

        public DbSet<Review> Reviews { get; set; }

        public DbSet<Favorite> Favorites { get; set; }

        public DbSet<Attachment> Attachments { get; set; }

        public DbSet<Notification> Notifications { get; set; }

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);

            // =========================
            // USER
            // =========================

            modelBuilder.Entity<User>()
                .HasIndex(u => u.Email)
                .IsUnique();

            // =========================
            // EVENT
            // =========================

            modelBuilder.Entity<Event>()
                .Property(e => e.TicketPrice)
                .HasPrecision(18, 2);

            modelBuilder.Entity<Event>()
                .HasOne(e => e.Organizer)
                .WithMany(u => u.OrganizedEvents)
                .HasForeignKey(e => e.OrganizerId)
                .OnDelete(DeleteBehavior.Restrict);

            // =========================
            // TICKET
            // =========================

            modelBuilder.Entity<Ticket>()
                .HasIndex(t => t.TicketCode)
                .IsUnique();

            modelBuilder.Entity<Ticket>()
                .Property(t => t.Price)
                .HasPrecision(18, 2);

            modelBuilder.Entity<Ticket>()
                .HasOne(t => t.Event)
                .WithMany(e => e.Tickets)
                .HasForeignKey(t => t.EventId)
                .OnDelete(DeleteBehavior.Cascade);

            modelBuilder.Entity<Ticket>()
                .HasOne(t => t.Participant)
                .WithMany(u => u.Tickets)
                .HasForeignKey(t => t.ParticipantId)
                .OnDelete(DeleteBehavior.Restrict);

            // =========================
            // REVIEW
            // =========================

            modelBuilder.Entity<Review>()
                .HasOne(r => r.Event)
                .WithMany(e => e.Reviews)
                .HasForeignKey(r => r.EventId)
                .OnDelete(DeleteBehavior.Cascade);

            modelBuilder.Entity<Review>()
                .HasOne(r => r.Participant)
                .WithMany(u => u.Reviews)
                .HasForeignKey(r => r.ParticipantId)
                .OnDelete(DeleteBehavior.Restrict);

            // Prevent duplicate review
            modelBuilder.Entity<Review>()
                .HasIndex(r => new
                {
                    r.ParticipantId,
                    r.EventId
                })
                .IsUnique();

            // =========================
            // FAVORITE
            // =========================

            modelBuilder.Entity<Favorite>()
                .HasOne(f => f.Event)
                .WithMany(e => e.Favorites)
                .HasForeignKey(f => f.EventId)
                .OnDelete(DeleteBehavior.Cascade);

            modelBuilder.Entity<Favorite>()
                .HasOne(f => f.Participant)
                .WithMany(u => u.Favorites)
                .HasForeignKey(f => f.ParticipantId)
                .OnDelete(DeleteBehavior.Restrict);

            // Prevent duplicate favorites
            modelBuilder.Entity<Favorite>()
                .HasIndex(f => new
                {
                    f.ParticipantId,
                    f.EventId
                })
                .IsUnique();

            // =========================
            // ATTACHMENT
            // =========================

            modelBuilder.Entity<Attachment>()
                .HasOne(a => a.Event)
                .WithMany(e => e.Attachments)
                .HasForeignKey(a => a.EventId)
                .OnDelete(DeleteBehavior.Cascade);

            // =========================
            // NOTIFICATION
            // =========================

            modelBuilder.Entity<Notification>()
                .HasOne(n => n.Event)
                .WithMany(e => e.Notifications)
                .HasForeignKey(n => n.EventId)
                .OnDelete(DeleteBehavior.Cascade);

            modelBuilder.Entity<Notification>()
                .HasOne(n => n.Participant)
                .WithMany(u => u.Notifications)
                .HasForeignKey(n => n.ParticipantId)
                .OnDelete(DeleteBehavior.Restrict);
        }
    }
}