using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.Filters;
using System.Security.Claims;

namespace GadgetHub.Attributes
{
    public class RoleAuthorizeAttribute : Attribute, IAuthorizationFilter
    {
        private readonly string[] _roles;

        public RoleAuthorizeAttribute(params string[] roles)
        {
            _roles = roles ?? Array.Empty<string>();
        }

        public void OnAuthorization(AuthorizationFilterContext context)
        {
            var http = context.HttpContext;

            var user = http.User;
            if (user?.Identity?.IsAuthenticated == true)
            {
                if (_roles.Any(r => user.IsInRole(r)))
                    return;

                var roleClaim = user.FindFirst(ClaimTypes.Role)?.Value;
                if (!string.IsNullOrWhiteSpace(roleClaim) && _roles.Contains(roleClaim))
                    return;
            }

            var sessionRole = http.Session?.GetString("Role");
            if (!string.IsNullOrWhiteSpace(sessionRole) && _roles.Contains(sessionRole))
                return;

            context.Result = new JsonResult(new { error = "Unauthorized" })
            {
                StatusCode = StatusCodes.Status403Forbidden
            };
        }
    }
}
