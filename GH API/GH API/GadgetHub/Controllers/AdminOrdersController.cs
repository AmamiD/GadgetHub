using Microsoft.AspNetCore.Mvc;
using GadgetHub.Data;
using GadgetHub.Entities.Models;
using GadgetHub.Entities.Dtos;
using GadgetHub.Services.Interfaces;
using Microsoft.EntityFrameworkCore;
using System;
using System.Linq;
using System.Threading.Tasks;
using System.Collections.Generic;
using GadgetHub.Attributes;

namespace GadgetHub.Controllers
{
    [ApiController]
    [RoleAuthorize("Admin")]
    [Route("api/admin/orders")]
    public class AdminOrdersController : ControllerBase
    {
        private readonly ApplicationDbContext _db;
        private readonly IDistributorSender _distributorSender;

        public AdminOrdersController(ApplicationDbContext db, IDistributorSender distributorSender)
        {
            _db = db;
            _distributorSender = distributorSender;
        }

        [HttpGet]
        public async Task<IActionResult> GetAllOrders()
        {
            var orders = await _db.Orders
                .Include(o => o.Items)
                .OrderByDescending(o => o.CreatedAt)
                .ToListAsync();

            return Ok(orders.Select(o => new
            {
                o.Id,
                o.CustomerName,
                o.CustomerEmail,
                o.Status,
                o.CreatedAt,
                ItemCount = o.Items.Count
            }));
        }

        [HttpGet("pending")]
        public async Task<IActionResult> GetPendingOrders()
        {
            var orders = await _db.Orders
                .Where(o => o.Status == "Pending")
                .Include(o => o.Items)
                .ToListAsync();

            return Ok(orders.Select(o => new
            {
                o.Id,
                o.CustomerName,
                o.CustomerEmail,
                o.CreatedAt,
                ItemCount = o.Items.Count
            }));
        }

        [HttpPost("{orderId:int}/request-quotations")]
        public async Task<IActionResult> RequestQuotations(int orderId)
        {
            var order = await _db.Orders
                .Include(o => o.Items)
                .FirstOrDefaultAsync(o => o.Id == orderId);

            if (order == null)
                return NotFound("Order not found.");

            if (order.Status != "Pending")
                return BadRequest($"Order status must be 'Pending', current status: {order.Status}");

            var distributors = await _db.Distributors.ToListAsync();
            if (!distributors.Any())
                return BadRequest("No distributors configured.");

            try
            {
                var tasks = new List<Task>();

                foreach (var distributor in distributors.Where(d => !string.IsNullOrEmpty(d.ApiUrl)))
                {
                    var itemsDto = order.Items.Select(i => new DistributorOrderItemDto
                    {
                        ProductId = i.ProductId,
                        Quantity = i.Quantity,
                        UnitPrice = i.UnitPrice
                    }).ToList();

                    tasks.Add(_distributorSender.RequestQuotation(
                        order.Id,
                        distributor.Id,
                        distributor.ApiUrl!,
                        itemsDto
                    ));
                }

                await Task.WhenAll(tasks);

                order.Status = "QuotationRequested";
                await _db.SaveChangesAsync();

                return Ok(new
                {
                    message = "Quotation requests sent to distributors",
                    distributorCount = distributors.Count,
                    orderStatus = order.Status
                });
            }
            catch (Exception ex)
            {
                return StatusCode(500, $"Error: {ex.Message}");
            }
        }

        [HttpGet("{orderId:int}/quotations")]
        public async Task<IActionResult> GetQuotationComparison(int orderId)
        {
            var quotations = await _db.Quotations
                .Where(q => q.OrderId == orderId)
                .Include(q => q.Distributor)
                .Include(q => q.Items)
                .ToListAsync();

            if (!quotations.Any()) return Ok(new { message = "No quotations received yet." });

            return Ok(quotations.Select(q => new
            {
                q.Id,
                q.DistributorId,
                DistributorName = q.Distributor?.Name ?? "Unknown",
                q.TotalPrice,
                q.EstimatedDelivery,
                q.ReceivedAt,
                Items = q.Items.Select(i => new
                {
                    i.ProductId,
                    i.QuantityAvailable,
                    i.UnitPrice,
                    i.IsAvailable
                })
            }));
        }

        [HttpGet("{orderId:int}/details")]
        public async Task<IActionResult> GetOrderDetailsForAdmin(int orderId)
        {
            var order = await _db.Orders
                .Include(o => o.Items)
                .FirstOrDefaultAsync(o => o.Id == orderId);

            if (order == null) return NotFound("Order not found.");

            return Ok(new
            {
                order.Id,
                order.CustomerName,
                order.CustomerEmail,
                order.Status,
                order.CreatedAt,
                Items = order.Items.Select(i => new
                {
                    i.Id,
                    i.ProductId,
                    i.Quantity
                })
            });
        }

        [HttpPost("{orderId:int}/confirm-quotation")]
        public async Task<IActionResult> ConfirmQuotation(int orderId, [FromBody] ConfirmQuotationRequest request)
        {
            var order = await _db.Orders
                .Include(o => o.Items)
                .FirstOrDefaultAsync(o => o.Id == orderId);

            if (order == null)
                return NotFound("Order not found");

            if (order.Status == "ConfirmedByDistributor")
                return BadRequest("Order is already confirmed by distributor. Cannot confirm/place again.");

            order.ApprovalNote = request.ApprovalNote;

            foreach (var itemReq in request.Items)
            {
                var orderItem = order.Items.FirstOrDefault(i => i.Id == itemReq.ItemId);
                if (orderItem == null) continue;

                var quotation = await _db.Quotations
                    .Include(q => q.Items)
                    .Include(q => q.Distributor)
                    .FirstOrDefaultAsync(q => q.Id == itemReq.QuotationId);

                if (quotation == null) continue;

                var qItem = quotation.Items.FirstOrDefault(q => q.ProductId == orderItem.ProductId && q.IsAvailable);
                if (qItem == null) continue;

                orderItem.SelectedDistributorId = quotation.DistributorId;
                orderItem.UnitPrice = qItem.UnitPrice;
                orderItem.EstimatedDelivery = quotation.EstimatedDelivery;
            }

            order.TotalAmount = order.Items.Sum(i => i.UnitPrice * i.Quantity);

            order.EstimatedDelivery = order.Items
                .Where(i => i.EstimatedDelivery != null)
                .Max(i => i.EstimatedDelivery);

            await _db.SaveChangesAsync();

            var groupedItems = order.Items
                .Where(i => i.SelectedDistributorId != null)
                .GroupBy(i => i.SelectedDistributorId!.Value);

            foreach (var group in groupedItems)
            {
                var distributorId = group.Key;
                var distributor = await _db.Distributors.FindAsync(distributorId);
                if (distributor == null || string.IsNullOrEmpty(distributor.ApiUrl)) continue;

                var distributorItems = group.Select(i => new DistributorOrderItemDto
                {
                    ProductId = i.ProductId,
                    Quantity = i.Quantity,
                    UnitPrice = i.UnitPrice
                }).ToList();

                var total = distributorItems.Sum(i => i.UnitPrice * i.Quantity);

                var confirmation = await _distributorSender.PlaceOrder(
                    order.Id,
                    distributorId,
                    distributor.ApiUrl!,
                    distributorItems,
                    total
                );

                order.DistributorOrderId = confirmation.DistributorOrderId;
            }

            order.Status = "OrderPlaced";
            await _db.SaveChangesAsync();

            return Ok(new
            {
                message = "Order approved and placed with multiple distributors",
                orderId = order.Id,
                status = order.Status,
                estimatedDelivery = order.EstimatedDelivery
            });
        }

        [HttpGet("confirmed")]
        public async Task<IActionResult> GetConfirmedOrders()
        {
            var orders = await _db.Orders
                .Where(o => o.Status == "ConfirmedByDistributor")
                .Include(o => o.Items)
                .ThenInclude(i => i.SelectedDistributor)
                .ToListAsync();

            return Ok(orders.Select(order => new
            {
                order.Id,
                order.CustomerName,
                order.CustomerEmail,
                order.Status,
                order.TotalAmount,
                order.CreatedAt,
                order.EstimatedDelivery,

                Items = order.Items.Select(i => new
                {
                    i.ProductId,
                    i.Quantity,
                    i.UnitPrice,
                    DistributorId = i.SelectedDistributorId,
                    DistributorName = i.SelectedDistributor?.Name
                })
            }));
        }
    }

    public class ConfirmQuotationRequest
    {
        public string? ApprovalNote { get; set; }
        public List<ConfirmItemQuotationDto> Items { get; set; } = new List<ConfirmItemQuotationDto>();
    }

    public class ConfirmItemQuotationDto
    {
        public int ItemId { get; set; }
        public int QuotationId { get; set; }
    }
}
