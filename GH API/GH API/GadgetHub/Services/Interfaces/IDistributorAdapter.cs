using GadgetHub.Entities.Models;
using GadgetHub.Entities.Dtos;

namespace GadgetHub.Services.Interfaces
{
    public interface IDistributorAdapter
    {
        Task<QuotationDto> GetQuotationAsync(Distributor distributor, IEnumerable<OrderItemDto> items);
        // Later: Task<DistributorOrderResult> PlaceOrderAsync(...)
    }
}
