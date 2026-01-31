using Microsoft.EntityFrameworkCore;
using GadgetHub.Entities.Models;

namespace GadgetHub.Data
{
    public class ApplicationDbContext : DbContext
    {
        public ApplicationDbContext(DbContextOptions<ApplicationDbContext> opts) : base(opts) { }

        public DbSet<User> Users { get; set; } = null!;
        public DbSet<Product> Products { get; set; } = null!;
        public DbSet<Distributor> Distributors { get; set; } = null!;
        public DbSet<Order> Orders { get; set; } = null!;
        public DbSet<OrderItem> OrderItems { get; set; } = null!;
        public DbSet<Quotation> Quotations { get; set; } = null!;
        public DbSet<QuotationItem> QuotationItems { get; set; } = null!;
        public DbSet<DistributorOrder> DistributorOrders { get; set; } = null!;

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);

            modelBuilder.Entity<Order>()
                .Property(o => o.TotalAmount)
                .HasPrecision(18, 2);

            modelBuilder.Entity<Order>()
                .Property(o => o.CreatedAt)
                .HasDefaultValueSql("GETUTCDATE()");

            modelBuilder.Entity<Order>()
                .Property(o => o.Status)
                .HasDefaultValue("PendingQuotations");

            modelBuilder.Entity<OrderItem>()
                .Property(i => i.UnitPrice)
                .HasPrecision(18, 2);

            modelBuilder.Entity<QuotationItem>()
                .Property(i => i.UnitPrice)
                .HasPrecision(18, 2);

            modelBuilder.Entity<Quotation>()
                .Property(q => q.TotalPrice)
                .HasPrecision(18, 2);

            modelBuilder.Entity<Quotation>()
                .HasMany(q => q.Items)
                .WithOne(qi => qi.Quotation)
                .HasForeignKey(qi => qi.QuotationId)
                .OnDelete(DeleteBehavior.Cascade);

            modelBuilder.Entity<OrderItem>()
               .HasOne(i => i.SelectedDistributor)
               .WithMany()
               .HasForeignKey(i => i.SelectedDistributorId)
               .OnDelete(DeleteBehavior.Restrict);


            modelBuilder.Entity<Quotation>()
                .Property(q => q.CreatedAt)
             .HasDefaultValueSql("GETUTCDATE()");

            modelBuilder.Entity<DistributorOrder>()
                .Property(d => d.Status)
                .HasDefaultValue("Placed");

            modelBuilder.Entity<DistributorOrder>()
                .Property(d => d.TotalAmount)
                .HasPrecision(18, 2);

            modelBuilder.Entity<User>()
                .Property(u => u.Role)
                .HasDefaultValue("Customer");

            modelBuilder.Entity<User>()
                .Property(u => u.CreatedAt)
                .HasDefaultValueSql("GETUTCDATE()");

    
            modelBuilder.Entity<Product>().HasData(
                new Product { Id = 1, SKU = "GW-001", Name = "Wireless Earbuds", Description = "High-quality wireless earbuds with noise cancellation." },
                new Product { Id = 2, SKU = "GW-002", Name = "Smartwatch 4", Description = "Feature-rich smartwatch with fitness tracking and notifications." },
                new Product { Id = 3, SKU = "GW-003", Name = "Portable Charger 10000mAh", Description = "Fast-charging power bank with dual USB outputs." },
                new Product { Id = 4, SKU = "GW-004", Name = "Bluetooth Speaker Mini", Description = "Compact speaker with deep bass and 12-hour playtime." },
                new Product { Id = 5, SKU = "GW-005", Name = "Gaming Mouse Pro", Description = "High precision gaming mouse with RGB lighting." },
                new Product { Id = 6, SKU = "GW-006", Name = "Mechanical Keyboard RGB", Description = "Backlit mechanical keyboard with blue switches." },
                new Product { Id = 7, SKU = "GW-007", Name = "Noise Cancelling Headphones", Description = "Over-ear headphones with active noise cancellation." },
                new Product { Id = 8, SKU = "GW-008", Name = "USB-C Fast Charger 30W", Description = "Compact wall charger with fast charging support." },
                new Product { Id = 9, SKU = "GW-009", Name = "Car Phone Holder", Description = "Adjustable and strong grip car mount for smartphones." },
                new Product { Id = 10, SKU = "GW-010", Name = "Smart LED Strip Light", Description = "Color-changing LED strip with remote and app control." },
                new Product { Id = 11, SKU = "GW-011", Name = "Laptop Cooling Pad", Description = "Cooling pad with dual fans for laptop heat management." },
                new Product { Id = 12, SKU = "GW-012", Name = "Wireless Keyboard & Mouse Combo", Description = "Slim wireless combo with long battery life." },
                new Product { Id = 13, SKU = "GW-013", Name = "Smart Home Plug", Description = "WiFi smart plug with app and voice assistant support." },
                new Product { Id = 14, SKU = "GW-014", Name = "Action Camera 4K", Description = "Waterproof action camera with 4K recording." },
                new Product { Id = 15, SKU = "GW-015", Name = "Fitness Tracker Band", Description = "Fitness band with heart rate and sleep tracking." },
                new Product { Id = 16, SKU = "GW-016", Name = "HD Webcam 1080p", Description = "High-definition webcam with built-in microphone." },
                new Product { Id = 17, SKU = "GW-017", Name = "USB 64GB Flash Drive", Description = "High-speed USB 3.0 flash drive 64GB." },
                new Product { Id = 18, SKU = "GW-018", Name = "Laptop Stand Adjustable", Description = "Ergonomic adjustable stand for laptops." },
                new Product { Id = 19, SKU = "GW-019", Name = "VR Headset Basic", Description = "Virtual reality headset compatible with smartphones." },
                new Product { Id = 20, SKU = "GW-020", Name = "Wireless Charging Pad", Description = "Qi wireless charger pad for smartphones and earbuds." }
  

            );


        }
    }
}
