using Microsoft.AspNetCore.Mvc;
using GadgetHub.Data;
using GadgetHub.Entities.Models;
using Microsoft.EntityFrameworkCore;
using GadgetHub.Attributes;
using System.Security.Claims;
using GadgetHub.Entities.Dtos;

namespace GadgetHub.Controllers
{
    [ApiController]
    [RoleAuthorize("Distributor")]
    [Route("api/distributor")]
    public class DistributorPortalController : ControllerBase
    {
        private readonly ApplicationDbContext _db;

        public DistributorPortalController(ApplicationDbContext db)
        {
            _db = db;
        }

        private bool TryGetDistributorId(out int distributorId)
        {
            distributorId = 0;

            var idStr =
                User.FindFirstValue(ClaimTypes.NameIdentifier)
                ?? HttpContext.Session.GetString("UserId")
                ?? HttpContext.Session.GetInt32("UserId")?.ToString()
                ?? HttpContext.Session.GetInt32("UserIdInt")?.ToString();

            return int.TryParse(idStr, out distributorId) && distributorId > 0;
        }

    
[HttpGet("quotation-requests")]
public async Task<IActionResult> GetQuotationRequests()
{
    if (!TryGetDistributorId(out var distributorId))
        return Unauthorized(new { message = "Invalid distributor identity" });

    var pendingOrders = await _db.Orders
        .AsNoTracking()
        .Where(o => o.Status == "QuotationRequested"
            && !_db.Quotations.Any(q => q.OrderId == o.Id && q.DistributorId == distributorId))
        .Include(o => o.Items)
        .ToListAsync();

    return Ok(pendingOrders.Select(o => new
    {
        o.Id,
        o.CustomerName,
        o.CreatedAt,
        Items = o.Items.Select(i => new { i.ProductId, i.Quantity })
    }));
}
        [HttpPost("submit-quotation")]
        public async Task<IActionResult> SubmitQuotation([FromBody] SubmitQuotationDto request)
        {
            if (!TryGetDistributorId(out var distributorId))
                return Unauthorized(new { message = "Invalid distributor identity" });

            var order = await _db.Orders
                .Include(o => o.Items)
                .FirstOrDefaultAsync(o => o.Id == request.OrderId);

            if (order == null) return NotFound("Order not found");

            if (order.Status != "QuotationRequested")
                return BadRequest($"Order is not in 'QuotationRequested' state. Current state: {order.Status}");

            var distributor = await _db.Distributors.FirstOrDefaultAsync(d => d.Id == distributorId);
            if (distributor == null) return BadRequest("Distributor not found");

            var alreadySubmitted = await _db.Quotations.AnyAsync(q =>
                q.OrderId == request.OrderId && q.DistributorId == distributorId);

            if (alreadySubmitted)
                return BadRequest("Quotation already submitted for this order by this distributor.");

            var quotation = new Quotation
            {
                OrderId = request.OrderId,
                DistributorId = distributorId,
                TotalPrice = request.TotalPrice,
                EstimatedDelivery = request.EstimatedDelivery,
                ReceivedAt = DateTime.UtcNow,
                Items = request.Items?.Select(i => new QuotationItem
                {
                    ProductId = i.ProductId,
                    QuantityAvailable = i.QuantityAvailable,
                    UnitPrice = i.UnitPrice,
                    IsAvailable = i.QuantityAvailable > 0
                }).ToList() ?? new List<QuotationItem>()
            };

            _db.Quotations.Add(quotation);
            await _db.SaveChangesAsync();

            int totalDistributors = await _db.Distributors.CountAsync();
            int quotationCount = await _db.Quotations.CountAsync(q => q.OrderId == request.OrderId);

            if (quotationCount >= totalDistributors)
            {
                order.Status = "QuotationReceived";
                await _db.SaveChangesAsync();
            }

            return Ok(new { message = "Quotation submitted successfully", quotationId = quotation.Id });
        }

        [HttpGet("order-status/{orderId:int}")]
        public async Task<IActionResult> GetDistributorOrderStatus(int orderId)
        {
            if (!TryGetDistributorId(out var distributorId))
                return Unauthorized(new { message = "Invalid distributor identity" });

            var order = await _db.Orders
                .Include(o => o.Items)
                .FirstOrDefaultAsync(o => o.Id == orderId);

            if (order == null)
                return NotFound(new { message = "Order not found" });

            if (order.Status != "OrderPlaced" && order.Status != "ConfirmedByDistributor")
            {
                return Ok(new
                {
                    status = order.Status,
                    message = "Admin has not placed distributor orders yet."
                });
            }

            var myItems = order.Items
                .Where(i => i.SelectedDistributorId == distributorId)
                .ToList();

            if (!myItems.Any())
            {
                return Ok(new
                {
                    selected = false,
                    message = "No items assigned to you for this order."
                });
            }

            return Ok(new
            {
                selected = true,
                order.Id,
                order.CustomerName,
                order.CustomerEmail,
                Items = myItems.Select(i => new
                {
                    i.ProductId,
                    i.Quantity,
                    i.UnitPrice,
                    i.EstimatedDelivery
                })
            });
        }

        [HttpPost("confirm-order")]
        public async Task<IActionResult> ConfirmDistributorOrder([FromBody] DistributorOrderConfirmationDto request)
        {
            if (!TryGetDistributorId(out var distributorId))
                return Unauthorized(new { message = "Invalid distributor identity" });

            var order = await _db.Orders
                .Include(o => o.Items)
                .FirstOrDefaultAsync(o => o.Id == request.GhOrderId);

            if (order == null)
                return NotFound("Order not found.");

            if (order.Status != "OrderPlaced" && order.Status != "ConfirmedByDistributor")
                return BadRequest("Order must be in 'OrderPlaced' state.");

            var myItems = order.Items
                .Where(i => i.SelectedDistributorId == distributorId)
                .ToList();

            if (!myItems.Any())
                return BadRequest("No items assigned to this distributor.");

            foreach (var item in myItems)
            {
                item.IsConfirmedByDistributor = true;

                if (request.EstimatedDelivery != null)
                    item.EstimatedDelivery = request.EstimatedDelivery;
            }

            var deliveries = order.Items.Where(i => i.EstimatedDelivery != null).Select(i => i.EstimatedDelivery);
            order.EstimatedDelivery = deliveries.Any() ? deliveries.Max() : null;

            bool allConfirmed = order.Items
                .Where(i => i.SelectedDistributorId != null)
                .All(i => i.IsConfirmedByDistributor);

            if (allConfirmed)
                order.Status = "ConfirmedByDistributor";

            await _db.SaveChangesAsync();

            return Ok(new
            {
                message = "Distributor confirmed assigned items",
                orderId = order.Id,
                confirmedItems = myItems.Count,
                orderStatus = order.Status
            });
        }
        
[HttpGet("assigned-orders")]
public async Task<IActionResult> GetAssignedOrders()
{
    if (!TryGetDistributorId(out var distributorId))
        return Unauthorized(new { message = "Invalid distributor identity" });

    var orders = await _db.Orders
        .AsNoTracking()
        .Where(o =>
            (o.Status == "OrderPlaced" || o.Status == "ConfirmedByDistributor") &&
            o.Items.Any(i => i.SelectedDistributorId == distributorId))
        .Include(o => o.Items)
        .ToListAsync();

    return Ok(orders.Select(o => new
    {
        o.Id,
        o.CustomerName,
        o.CustomerEmail,
        o.Status,
        o.CreatedAt,
        o.EstimatedDelivery,
        Items = o.Items
            .Where(i => i.SelectedDistributorId == distributorId)
            .Select(i => new
            {
                i.Id,
                i.ProductId,
                i.Quantity,
                i.UnitPrice,
                i.EstimatedDelivery,
                i.IsConfirmedByDistributor
            })
    }));
}

    }

    public class SubmitQuotationDto
    {
        public int OrderId { get; set; }
        public decimal TotalPrice { get; set; }
        public DateTime EstimatedDelivery { get; set; }
        public List<QuotationItemDto>? Items { get; set; }
    }

    public class QuotationItemDto
    {
        public int ProductId { get; set; }
        public int QuantityAvailable { get; set; }
        public decimal UnitPrice { get; set; }
    }
}
