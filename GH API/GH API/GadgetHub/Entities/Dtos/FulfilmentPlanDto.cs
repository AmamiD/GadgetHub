using System;

namespace GadgetHub.Entities.Dtos;

public class FulfilmentPlanDto
{ 
    public List<FulfilmentItemDto> ? Items { get; set; }
    public decimal Total { get; set; }

}
