using GadgetHub.Entities.Dtos;

namespace GadgetHub.Services.Interfaces
{
    public interface IAuthService
    {
        Task<(bool success, string? role, string? dashboard, string? error)> LoginAsync(LoginDto dto);
        Task<(bool success, string? error)> RegisterAsync(RegisterDto dto);
        Task<(bool success, string? error)> RegisterDistributorAsync(DistributorRegisterDto dto);
        Task LogoutAsync();
    }
}
