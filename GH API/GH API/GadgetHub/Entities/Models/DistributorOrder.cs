namespace GadgetHub.Entities.Models
{
    public class DistributorOrder
    {
        public int Id { get; set; }
        public int OrderId { get; set; }
        public int DistributorId { get; set; }
        public string DistributorOrderId { get; set; } = null!;
        public string Status { get; set; } = null!;
        public decimal TotalAmount { get; set; }
    }
}
