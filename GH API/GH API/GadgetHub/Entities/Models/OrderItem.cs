namespace GadgetHub.Entities.Models
{
    public class OrderItem
    {
        public int Id { get; set; }
        public int OrderId { get; set; }
        public Order? Order { get; set; }
        public int ProductId { get; set; }
        public int Quantity { get; set; }
        public int? SelectedDistributorId { get; set; }
        public decimal UnitPrice { get; set; }
        public Distributor ? SelectedDistributor { get; set; }
        public bool IsConfirmedByDistributor { get; set; } = false;
        public DateTime? EstimatedDelivery { get; set; }
    }
}
