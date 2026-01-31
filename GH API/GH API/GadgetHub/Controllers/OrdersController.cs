using Microsoft.AspNetCore.Mvc;
using GadgetHub.Data;
using GadgetHub.Entities.Dtos;
using GadgetHub.Entities.Models;
using Microsoft.EntityFrameworkCore;
using GadgetHub.Attributes;

namespace GadgetHub.Controllers
{
    [ApiController]
    [Route("api/orders")]
    public class OrdersController : ControllerBase
    {
        private readonly ApplicationDbContext _db;

        public OrdersController(ApplicationDbContext db)
        {
            _db = db;
        }

        
        [HttpPost]
        [RoleAuthorize("Customer")]
        public async Task<IActionResult> CreateOrder([FromBody] OrderRequestDto request)
        {
            if (request == null || request.Items == null || !request.Items.Any())
                return BadRequest("Order must contain at least one item.");

            var customerName = HttpContext.Session.GetString("Name");
            var customerEmail = HttpContext.Session.GetString("Email");

            if (string.IsNullOrEmpty(customerName) || string.IsNullOrEmpty(customerEmail))
                return Unauthorized("User session expired. Please login again.");

            var order = new Order
            {
                CustomerName = customerName,
                CustomerEmail = customerEmail,
                Status = "Pending",
                CreatedAt = DateTime.UtcNow,
                Items = request.Items.Select(i => new OrderItem
                {
                    ProductId = i.ProductId,
                    Quantity = i.Quantity
                }).ToList()
            };

            _db.Orders.Add(order);
            await _db.SaveChangesAsync();

            return Ok(new
            {
                orderId = order.Id,
                status = order.Status
            });
        }

        [HttpGet("my")]
        [RoleAuthorize("Customer")]
        public async Task<IActionResult> GetMyOrders()
        {
            var email = HttpContext.Session.GetString("Email");
            if (string.IsNullOrEmpty(email))
                return Unauthorized(new { message = "Session expired. Please login again." });

            var orders = await _db.Orders
                .AsNoTracking()
                .Where(o => o.CustomerEmail == email)
                .OrderByDescending(o => o.CreatedAt)
                .Select(o => new
                {
                    o.Id,
                    o.Status,
                    o.CreatedAt
                })
                .ToListAsync();

            return Ok(orders);
        }

        [HttpGet("{id:int}")]
        [RoleAuthorize("Customer", "Admin")]
        public async Task<IActionResult> GetOrder(int id)
        {
            var role = HttpContext.Session.GetString("Role");
            var sessionEmail = HttpContext.Session.GetString("Email");

            if (string.IsNullOrEmpty(role))
                return Unauthorized(new { message = "Session expired. Please login again." });

            var order = await _db.Orders
                .Include(o => o.Items)
                .ThenInclude(i => i.SelectedDistributor)
                .FirstOrDefaultAsync(o => o.Id == id);

            if (order == null)
                return NotFound(new { message = "Order not found" });

            if (role == "Customer")
            {
                if (string.IsNullOrEmpty(sessionEmail))
                    return Unauthorized(new { message = "Session expired. Please login again." });

                if (!string.Equals(order.CustomerEmail, sessionEmail, StringComparison.OrdinalIgnoreCase))
                {
                
                    return StatusCode(StatusCodes.Status403Forbidden, new { message = "You are not allowed to view this order." });
                }
            }

            bool isConfirmed = order.Status == "ConfirmedByDistributor";

            return Ok(new
            {
                order.Id,
                order.CustomerName,
                order.CustomerEmail,
                order.Status,
                CreatedAt = order.CreatedAt,
                TotalAmount = isConfirmed ? order.TotalAmount : (decimal?)null,
                EstimatedDelivery = isConfirmed ? order.EstimatedDelivery : null,
                Items = order.Items.Select(i => new
                {
                    i.ProductId,
                    i.Quantity,
                    UnitPrice = isConfirmed ? i.UnitPrice : (decimal?)null,
                    DistributorId = isConfirmed ? i.SelectedDistributorId : null,
                    DistributorName = isConfirmed ? i.SelectedDistributor?.Name : null
                })
            });
        }
    }
}
