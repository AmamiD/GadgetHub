using GadgetHub.Services.Interfaces;
using GadgetHub.Data;
using GadgetHub.Entities.Dtos;
using GadgetHub.Entities.Models;
using Microsoft.EntityFrameworkCore;

namespace GadgetHub.Services
{
    public class QuotationService : IQuotationService
    {
        private readonly ApplicationDbContext _db;
        private readonly IDistributorAdapter _adapter;

        public QuotationService(ApplicationDbContext db, IDistributorAdapter adapter)
        {
            _db = db;
            _adapter = adapter;
        }

        // Request quotations from all distributors
        public async Task<List<InternalQuotationResultDto>> RequestQuotationsAsync(
            int orderId,
            IEnumerable<OrderItemDto> items)
        {
            var distributors = await _db.Distributors.ToListAsync();

            var tasks = distributors.Select(async d =>
            {
                var quotation = await _adapter.GetQuotationAsync(d, items);

                return new InternalQuotationResultDto
                {
                    DistributorId = d.Id,
                    Items = quotation.Items
                };
            });

            return (await Task.WhenAll(tasks)).ToList();
        }

        // Choose the best fulfillment plan per item across all distributors
        public FulfilmentPlanDto ChooseBestPlan(
            int orderId,
            IEnumerable<InternalQuotationResultDto> quotations)
        {
            var solution = new Dictionary<int, FulfilmentItemDto>();

            foreach (var q in quotations)
            {
                if (q.Items == null) continue;

                foreach (var qi in q.Items)
                {
                    if (!qi.Available) continue;

                    if (!solution.TryGetValue(qi.ProductId, out var existing) 
                        || qi.UnitPrice < existing.UnitPrice)
                    {
                        solution[qi.ProductId] = new FulfilmentItemDto
                        {
                            ProductId = qi.ProductId,
                            Quantity = qi.Quantity,
                            SelectedDistributorId = q.DistributorId,
                            UnitPrice = qi.UnitPrice
                        };
                    }
                }
            }

            var total = solution.Values.Sum(i => i.UnitPrice * i.Quantity);

            return new FulfilmentPlanDto
            {
                Items = solution.Values.ToList(),
                Total = total
            };
        }

        Task<List<QuotationDto>> IQuotationService.RequestQuotationsAsync(int orderId, IEnumerable<OrderItemDto> items)
        {
            throw new NotImplementedException();
        }

        public FulfilmentPlanDto ChooseBestPlan(int orderId, IEnumerable<QuotationDto> quotations)
        {
            throw new NotImplementedException();
        }
    }
}

// Internal DTO used only inside the service
public class InternalQuotationResultDto
{
    public int DistributorId { get; set; }
    public List<QuotationItemDto>? Items { get; set; }
}

// Fulfillment item assigned to a distributor
public class FulfilmentItemDto
{
    public int ProductId { get; set; }
    public int Quantity { get; set; }
    public int SelectedDistributorId { get; set; }
    public decimal UnitPrice { get; set; }
}

// Final plan for an order
public class FulfilmentPlanDto
{
    public List<FulfilmentItemDto> Items { get; set; } = new();
    public decimal Total { get; set; }
}
