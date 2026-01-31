using System;

namespace GadgetHub.Entities.Dtos;

public class QuotationDto
{
    public int DistributorId { get; set; }
    public decimal TotalPrice { get; set; }
     public int OrderId { get; set; }
    public List<QuotationItemDto> ? Items { get; set; }
     public QuotationDto(int distributorId, decimal totalPrice, int orderId, List<QuotationItemDto> items)
    {
        DistributorId = distributorId;
        TotalPrice = totalPrice;
        OrderId = orderId;
        Items = items;
    }
    public QuotationDto() { } 

}
