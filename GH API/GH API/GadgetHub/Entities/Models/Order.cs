using System;
using System.Collections.Generic;

namespace GadgetHub.Entities.Models
{
    public class Order
    {
        public int Id { get; set; }
        public string ? CustomerName { get; set; }
        public string ? CustomerEmail { get; set; }
        public DateTime CreatedAt { get; set; }
        public string ? Status { get; set; }
        public int? SelectedDistributorId { get; set; }
        public string ? DistributorOrderId { get; set; }
        public decimal TotalAmount { get; set; }
        public DateTime? EstimatedDelivery { get; set; }
        public string ? ApprovalNote { get; set; }
        public List<OrderItem> Items { get; set; } = new List<OrderItem>();
        public List<Quotation> Quotations { get; set; } = new List<Quotation>();
        public Distributor ? SelectedDistributor { get; set; }
    }
}
