using GadgetHub.Services.Interfaces;
using GadgetHub.Entities.Dtos;
using GadgetHub.Entities.Models;

namespace GadgetHub.Services
{
    public class MockDistributorAdapter : IDistributorAdapter
    {
        private readonly Random _rnd = new();

        // Simulate calling distributor and returning prices/availability
        public Task<QuotationDto> GetQuotationAsync(Distributor distributor, IEnumerable<OrderItemDto> items)
        {
            var list = items.Select(i =>
            {
                // Deterministic-ish price variation based on distributor id and product id
                var basePrice = i.ProductId switch
                {
                    1 => 49.99M,
                    2 => 129.99M,
                    3 => 25.00M,
                    _ => 10.00M
                };

                decimal variance = 1 + ((decimal)distributor.Id - 2) * 0.03M + ((decimal)(_rnd.NextDouble() - 0.5) * 0.08M);
                var price = Math.Round(basePrice * variance, 2);
                bool available = _rnd.NextDouble() > 0.12; // ~12% chance not available

                return new QuotationItemDto
                {
                    ProductId = i.ProductId,
                    Quantity = i.Quantity,
                    UnitPrice = price,
                    Available = available
                };
            }).ToList();

            var total = list.Sum(x => x.UnitPrice * x.Quantity);
            return Task.FromResult(new QuotationDto
            {
                DistributorId = distributor.Id,
                Items = list
            });
        }
    }
}
