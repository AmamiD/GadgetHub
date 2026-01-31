/*using System.Text;
using System.Text.Json;
using Microsoft.AspNetCore.Mvc;
using GadgetHub.Entities.Dtos;

namespace GadgetHub.Controllers.Mock
{
    [ApiController]
    [Route("mock")]
    public class MockDistributorController : ControllerBase
    {
        private readonly IHttpClientFactory _factory;
        private readonly IConfiguration _config;
        private readonly ILogger<MockDistributorController> _logger;

        public MockDistributorController(
            IHttpClientFactory factory,
            IConfiguration config,
            ILogger<MockDistributorController> logger)
        {
            _factory = factory;
            _config = config;
            _logger = logger;
        }

        [HttpPost("techworld/orders")]
        public async Task<IActionResult> TechWorldOrder([FromBody] JsonElement payload)
        {
            await SimulateAndSendQuotation(1, payload);
            return Ok(new { received = true });
        }

        [HttpPost("electrocom/orders")]
        public async Task<IActionResult> ElectroComOrder([FromBody] JsonElement payload)
        {
            await SimulateAndSendQuotation(2, payload);
            return Ok(new { received = true });
        }

        [HttpPost("gadgetcentral/orders")]
        public async Task<IActionResult> GadgetCentralOrder([FromBody] JsonElement payload)
        {
            await SimulateAndSendQuotation(3, payload);
            return Ok(new { received = true });
        }

        private async Task SimulateAndSendQuotation(int distributorId, JsonElement orderPayload)
        {
            var orderId = orderPayload.GetProperty("orderId").GetInt32();
            var items = orderPayload.GetProperty("items").EnumerateArray()
                .Select(i => new
                {
                    productId = i.GetProperty("productId").GetInt32(),
                    quantity = i.GetProperty("quantity").GetInt32()
                })
                .ToList();

            var rnd = new Random();
            var itemsDto = new List<QuotationItemDto>();
            decimal total = 0M;

            foreach (var it in items)
            {
                decimal basePrice = it.productId switch
                {
                    1 => 49.99M,
                    2 => 129.99M,
                    3 => 25.00M,
                    _ => 10M
                };

                decimal variance =
                    1
                    + ((decimal)distributorId - 2) * 0.03M
                    + (decimal)(rnd.NextDouble() - 0.5) * 0.08M;

                var price = Math.Round(basePrice * variance, 2);
                bool available = rnd.NextDouble() > 0.12;

                itemsDto.Add(new QuotationItemDto
                {
                    ProductId = it.productId,
                    Quantity = it.quantity,
                    UnitPrice = price,
                    Available = available
                });

                total += price * it.quantity;
            }

            var qDto = new QuotationDto
            {
                DistributorId = distributorId,
                OrderId = orderId,
                TotalPrice = total,
                Items = itemsDto
            };

            var client = _factory.CreateClient();
            var baseAddr = _config.GetValue<string>("AppBaseUrl")?.TrimEnd('/') ?? "https://localhost:5001";
            var callbackUrl = $"{baseAddr}/api/distributor/quotations";

            var json = JsonSerializer.Serialize(qDto);
            var content = new StringContent(json, Encoding.UTF8, "application/json");

            try
            {
                var res = await client.PostAsync(callbackUrl, content);
                _logger.LogInformation("Posted quotation back: {code}", res.StatusCode);
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error posting quotation callback");
            }
        }
    }
}
*/