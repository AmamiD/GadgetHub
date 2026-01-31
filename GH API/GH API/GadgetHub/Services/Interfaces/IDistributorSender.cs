using GadgetHub.Entities.Dtos;

namespace GadgetHub.Services.Interfaces
{
    public interface IDistributorSender
    {
        // Send order to all distributors (bulk dispatch)
        Task SendOrderToAllDistributorsAsync(int orderId);

        // Place a single order to a specific distributor
        Task<DistributorConfirmation> PlaceOrder(
            int orderId,
            int distributorId,
            string apiUrl,
            List<DistributorOrderItemDto> items,
            decimal totalPrice
        );

        // Request a quotation from a specific distributor
        Task RequestQuotation(
            int orderId,
            int distributorId,
            string apiUrl,
            List<DistributorOrderItemDto> items
        );
        object RequestQuotation(int id1, int id2, string v, List<object> list);
    }
}
