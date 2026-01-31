namespace GadgetHub.Entities.Models
{
    public class Product
    {
        public int Id { get; set; }
        public string SKU { get; set; } = null!;
        public string Name { get; set; } = null!;
       public string Description { get; set; } = null!;
       public string ? ImageUrl { get; set; }
    }
}

