namespace GadgetHub.Entities.Models
{
    public class Distributor
    {
        public int Id { get; set; }
        public string Name { get; set; } = null!;
        public string BaseUrl { get; set; } = null!;
        public string ? ApiUrl { get; set; }
        public string Email { get; set; } = null!;
        public string PasswordHash { get; set; } = null!;
    }
}
