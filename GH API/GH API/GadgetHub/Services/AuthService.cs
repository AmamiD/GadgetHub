using GadgetHub.Data;
using GadgetHub.Entities.Models;
using GadgetHub.Entities.Dtos;
using GadgetHub.Services.Interfaces;
using Microsoft.AspNetCore.Authentication;
using Microsoft.EntityFrameworkCore;
using Microsoft.AspNetCore.Http;
using System.Security.Claims;

public class AuthService : IAuthService
{
    private readonly ApplicationDbContext _db;
    private readonly IHttpContextAccessor _http;

    public AuthService(ApplicationDbContext db, IHttpContextAccessor http)
    {
        _db = db;
        _http = http;
    }

    public async Task<(bool success, string? role, string? dashboard, string? error)> LoginAsync(LoginDto dto)
    {
        var ctx = _http.HttpContext;
        if (ctx == null) return (false, null, null, "No HTTP context");

        // -------- DISTRIBUTOR --------
        var distributor = await _db.Distributors.FirstOrDefaultAsync(d => d.Email == dto.Email);
        if (distributor != null)
        {
            if (!BCrypt.Net.BCrypt.Verify(dto.Password, distributor.PasswordHash))
                return (false, null, null, "Invalid password");

            var claims = new List<Claim>
            {
                new Claim(ClaimTypes.NameIdentifier, distributor.Id.ToString()),
                new Claim(ClaimTypes.Role, "Distributor"),
                new Claim(ClaimTypes.Name, distributor.Name ?? distributor.Email),
                new Claim(ClaimTypes.Email, distributor.Email)
            };

            var identity = new ClaimsIdentity(claims, "Cookies");
            var principal = new ClaimsPrincipal(identity);

            // issue auth cookie (important if RoleAuthorize checks User.IsAuthenticated / roles)
            await ctx.SignInAsync("Cookies", principal, new AuthenticationProperties
            {
                IsPersistent = true,
                AllowRefresh = true,
                ExpiresUtc = DateTimeOffset.UtcNow.AddDays(2)
            });

            // Session keys (make them consistent with TryGetDistributorId)
            ctx.Session.SetInt32("UserId", distributor.Id);
            ctx.Session.SetString("UserId", distributor.Id.ToString());
            ctx.Session.SetInt32("UserIdInt", distributor.Id);

            ctx.Session.SetString("Role", "Distributor");
            ctx.Session.SetString("Name", distributor.Name ?? distributor.Email);
            ctx.Session.SetString("Email", distributor.Email);

            return (true, "Distributor", "DistributorDashboard", null);
        }

        // -------- USER --------
        var user = await _db.Users.FirstOrDefaultAsync(u => u.Email == dto.Email);
        if (user == null)
            return (false, null, null, "Email not found");

        if (!BCrypt.Net.BCrypt.Verify(dto.Password, user.PasswordHash))
            return (false, null, null, "Invalid password");

        var role = user.Role ?? "Customer";

        var userClaims = new List<Claim>
        {
            new Claim(ClaimTypes.NameIdentifier, user.Id.ToString()),
            new Claim(ClaimTypes.Role, role),
            new Claim(ClaimTypes.Name, user.Name ?? user.Email!),
            new Claim(ClaimTypes.Email, user.Email!)
        };

        var userIdentity = new ClaimsIdentity(userClaims, "Cookies");
        var userPrincipal = new ClaimsPrincipal(userIdentity);

        await ctx.SignInAsync("Cookies", userPrincipal, new AuthenticationProperties
        {
            IsPersistent = true,
            AllowRefresh = true,
            ExpiresUtc = DateTimeOffset.UtcNow.AddDays(2)
        });

        ctx.Session.SetString("UserId", user.Id.ToString());
        ctx.Session.SetInt32("UserId", user.Id);          // keep consistent
        ctx.Session.SetInt32("UserIdInt", user.Id);

        ctx.Session.SetString("Role", role);
        ctx.Session.SetString("Name", user.Name ?? user.Email!);
        ctx.Session.SetString("Email", user.Email!);

        string dashboard = role == "Admin" ? "AdminDashboard" : "CustomerDashboard";
        return (true, role, dashboard, null);
    }

    public async Task<(bool success, string? error)> RegisterAsync(RegisterDto dto)
    {
        if (await _db.Users.AnyAsync(u => u.Email == dto.Email))
            return (false, "Email already exists");

        var user = new User
        {
            Name = dto.Name,
            Email = dto.Email,
            PasswordHash = BCrypt.Net.BCrypt.HashPassword(dto.Password),
            Role = dto.Role,
            CreatedAt = DateTime.UtcNow
        };

        _db.Users.Add(user);
        await _db.SaveChangesAsync();

        return (true, null);
    }

    public async Task<(bool success, string? error)> RegisterDistributorAsync(DistributorRegisterDto dto)
    {
        if (await _db.Distributors.AnyAsync(d => d.Email == dto.Email))
            return (false, "Email already exists");

        var distributor = new Distributor
        {
            Name = dto.Name,
            Email = dto.Email,
            BaseUrl = dto.BaseUrl,
            PasswordHash = BCrypt.Net.BCrypt.HashPassword(dto.Password)
        };

        _db.Distributors.Add(distributor);
        await _db.SaveChangesAsync();

        return (true, null);
    }

    public async Task LogoutAsync()
    {
        var ctx = _http.HttpContext;
        if (ctx == null) return;

        ctx.Session.Clear();
        await ctx.SignOutAsync("Cookies");
    }
}
