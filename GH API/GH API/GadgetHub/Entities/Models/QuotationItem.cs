using System.ComponentModel.DataAnnotations;

namespace GadgetHub.Entities.Models
{
    public class QuotationItem
    {
        public int Id { get; set; }
        public int QuotationId { get; set; }
        public int ProductId { get; set; }

        [Range(0, int.MaxValue)]
        public int QuantityAvailable { get; set; }
        public decimal UnitPrice { get; set; }
        public bool IsAvailable { get; set; }
         public Quotation ? Quotation { get; set; }   
        public Product ? Product { get; set; } 
    }
}
