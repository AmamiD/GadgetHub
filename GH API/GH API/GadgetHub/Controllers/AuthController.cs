using Microsoft.AspNetCore.Mvc;
using GadgetHub.Services.Interfaces;
using GadgetHub.Entities.Dtos;
using System.Security.Claims;

namespace GadgetHub.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class AuthController : ControllerBase
    {
        private readonly IAuthService _auth;

        public AuthController(IAuthService auth) => _auth = auth;

        
        [HttpPost("register")]
        public async Task<IActionResult> Register([FromBody] RegisterDto dto)
        {
            var (success, error) = await _auth.RegisterAsync(dto);
            if (!success) return BadRequest(new { error });
            return Ok(new { message = "User registered successfully" });
        }

    
            [HttpPost("login")]
    public async Task<IActionResult> Login([FromBody] LoginDto dto)
    {
        var result = await _auth.LoginAsync(dto);

        if (!result.success)
            return Unauthorized(new { error = result.error });

        return Ok(new
        {
            role = result.role,
            dashboard = result.dashboard
        });
    }

    
        [HttpPost("register-distributor")]
        public async Task<IActionResult> RegisterDistributor([FromBody] DistributorRegisterDto dto)
        {
            var (success, error) = await _auth.RegisterDistributorAsync(dto);
            if (!success) return BadRequest(new { error });

            return Ok(new { message = "Distributor registered successfully" });
        }
[HttpPost("logout")]
public async Task<IActionResult> Logout()
{
    await _auth.LogoutAsync();
    return Ok(new { message = "Logged out successfully" });
}



[HttpGet("me")]
public IActionResult Me()
{
   
    var role =
        User.FindFirstValue(ClaimTypes.Role)
        ?? HttpContext.Session.GetString("Role");

    var name =
        User.FindFirstValue(ClaimTypes.Name)
        ?? HttpContext.Session.GetString("Name");

    var email =
        User.FindFirstValue(ClaimTypes.Email)
        ?? HttpContext.Session.GetString("Email");

    var userId =
        User.FindFirstValue(ClaimTypes.NameIdentifier)
        ?? HttpContext.Session.GetInt32("UserId")?.ToString();

    if (string.IsNullOrWhiteSpace(role))
        return Unauthorized(new { message = "Not logged in" });

    return Ok(new
    {
        role,
        name,
        email,
        userId
    });
}

    }
}
