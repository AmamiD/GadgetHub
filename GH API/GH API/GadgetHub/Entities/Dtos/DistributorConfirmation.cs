using System;

namespace GadgetHub.Entities.Dtos;

public class DistributorConfirmation

{
   public bool Success { get; set; }
    public string? DistributorOrderId { get; set; }
    public string? Message { get; set; }
    public int? Status { get; set; }
}
