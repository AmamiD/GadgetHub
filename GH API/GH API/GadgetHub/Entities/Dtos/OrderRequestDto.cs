using System;

namespace GadgetHub.Entities.Dtos;

public class OrderRequestDto
{
      
        public List<OrderItemDto>  Items { get; set; } = new();
}