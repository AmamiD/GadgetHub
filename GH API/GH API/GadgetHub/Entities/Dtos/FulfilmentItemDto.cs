using System;

namespace GadgetHub.Entities.Dtos;

public class FulfilmentItemDto
{
    public int ProductId { get; set; }
    public int Quantity { get; set; }
    public int SelectedDistributorId { get; set; }
    public decimal UnitPrice { get; set; }

}
