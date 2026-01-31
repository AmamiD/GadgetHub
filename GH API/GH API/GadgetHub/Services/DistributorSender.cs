using System.Text;
using System.Text.Json;
using System.Net.Http.Json;
using GadgetHub.Data;
using GadgetHub.Services.Interfaces;
using Microsoft.EntityFrameworkCore;
using GadgetHub.Entities.Dtos;

namespace GadgetHub.Services
{
    public class DistributorSender : IDistributorSender
    {
        private readonly IHttpClientFactory _httpFactory;
        private readonly ApplicationDbContext _db;
        private readonly IConfiguration _config;
        private readonly ILogger<DistributorSender> _logger;

        public DistributorSender(
            IHttpClientFactory httpFactory,
            ApplicationDbContext db,
            IConfiguration config,
            ILogger<DistributorSender> logger)
        {
            _httpFactory = httpFactory;
            _db = db;
            _config = config;
            _logger = logger;
        }

        // ---------------------------------------------------------------------
        // 1. Send full order to all distributors
        // ---------------------------------------------------------------------
        public async Task SendOrderToAllDistributorsAsync(int orderId)
        {
            var order = await _db.Orders
                .Include(o => o.Items)
                .FirstOrDefaultAsync(o => o.Id == orderId);

            if (order == null)
                throw new InvalidOperationException("Order not found");

            var payload = new
            {
                orderId = order.Id,
                customerName = order.CustomerName,
                customerEmail = order.CustomerEmail,
                items = order.Items.Select(i => new
                {
                    productId = i.ProductId,
                    quantity = i.Quantity
                }).ToList()
            };

            var json = JsonSerializer.Serialize(payload);
            var content = new StringContent(json, Encoding.UTF8, "application/json");

            var baseAddr = _config.GetValue<string>("AppBaseUrl")?.TrimEnd('/') 
                           ?? "https://localhost:5001";

            var endpoints = new[]
            {
                "/mock/techworld/orders",
                "/mock/electrocom/orders",
                "/mock/gadgetcentral/orders"
            };

            foreach (var ep in endpoints)
            {
                try
                {
                    var client = _httpFactory.CreateClient();
                    await client.PostAsync($"{baseAddr}{ep}", content);
                }
                catch (Exception ex)
                {
                    _logger.LogError(ex, "Error sending to {ep}", ep);
                }
            }

            order.Status = "SentToDistributors";
            await _db.SaveChangesAsync();
        }

        // ---------------------------------------------------------------------
        // 2. Interface method: Request quotation
        // ---------------------------------------------------------------------
        public async Task RequestQuotation(
            int orderId,
            int distributorId,
            string apiUrl,
           List<DistributorOrderItemDto> items)
        {
            try
            {
                var payload = new
                {
                    OrderId = orderId,
                    DistributorId = distributorId,
                    Items = items
                };

                var client = _httpFactory.CreateClient();
                var res = await client.PostAsJsonAsync($"{apiUrl}/GetQuotation", payload);

                if (!res.IsSuccessStatusCode)
                    _logger.LogWarning("Quotation request failed. Status: {code}", res.StatusCode);
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error sending quotation request");
            }
        }

        // ---------------------------------------------------------------------
        // 3. Interface method: Place order
        // ---------------------------------------------------------------------
public async Task<DistributorConfirmation> PlaceOrder(
    int orderId,
    int distributorId,
    string apiUrl,
    List<DistributorOrderItemDto> items,
    decimal totalPrice)
{
    try
    {
        var payload = new
        {
            OrderId = orderId,
            DistributorId = distributorId,
            TotalPrice = totalPrice,
            Items = items.Select(i => new 
            {
                ProductId = i.ProductId,
                Quantity = i.Quantity,
                UnitPrice = i.UnitPrice
            }).ToList()
        };

        var client = _httpFactory.CreateClient();
        var res = await client.PostAsJsonAsync($"{apiUrl}/PlaceOrder", payload);

        if (!res.IsSuccessStatusCode)
        {
            return new DistributorConfirmation
            {
                Success = false,
                Status = (int)res.StatusCode,
                Message = "Distributor API returned an error"
            };
        }

        var data = await res.Content.ReadFromJsonAsync<DistributorConfirmation>();

        if (data == null)
        {
            return new DistributorConfirmation
            {
                Success = false,
                Message = "Invalid or empty response from distributor"
            };
        }

        return data;
    }
    catch (Exception ex)
    {
        _logger.LogError(ex, "Error placing order to distributor");

        return new DistributorConfirmation
        {
            Success = false,
            Message = ex.Message
        };
    }
}
        object IDistributorSender.RequestQuotation(int id1, int id2, string v, List<object> list)
        {
            return RequestQuotation(id1, id2, v, list);
        }

        private object RequestQuotation(int id1, int id2, string v, List<object> list)
        {
            throw new NotImplementedException();
        }
    }
}
