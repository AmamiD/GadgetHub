namespace GadgetHub.Entities.Dtos
{
    public class DistributorOrderConfirmationDto
    {
        public int GhOrderId { get; set; }
        public DateTime? EstimatedDelivery { get; set; }
        public int? DistributorOrderId { get; set; }
    }
}
