using System;
using System.Collections.Generic;

namespace GadgetHub.Entities.Models
{
    public class Quotation
    {
        public int Id { get; set; }
        public int OrderId { get; set; }
        public int DistributorId { get; set; }
        public decimal TotalPrice { get; set; }
        public DateTime? EstimatedDelivery { get; set; }
        public DateTime ReceivedAt { get; set; }
        public DateTime CreatedAt { get; set; }
        public Order? Order { get; set; }
        public Distributor? Distributor { get; set; }
        public List<QuotationItem> Items { get; set; } = new List<QuotationItem>();
        // public object? QuotationItems { get; internal set; }
        // [NotMapped]
        // public object? QuotationItems { get; internal set; }
    }
}
