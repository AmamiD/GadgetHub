using System;

namespace GadgetHub.Entities.Dtos;

public class DistributorOrderItemDto
{
   public int ProductId { get; set; }
    public int Quantity { get; set; }
    public decimal UnitPrice { get; set; }
}
