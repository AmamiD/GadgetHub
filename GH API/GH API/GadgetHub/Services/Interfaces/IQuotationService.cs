using GadgetHub.Entities.Dtos;

namespace GadgetHub.Services.Interfaces
{
    public interface IQuotationService
    {
        Task<List<QuotationDto>> RequestQuotationsAsync(int orderId, IEnumerable<OrderItemDto> items);
        FulfilmentPlanDto ChooseBestPlan(int orderId, IEnumerable<QuotationDto> quotations);
    }
}
