using System.Net.Http.Headers;
using System.Security.Cryptography;
using System.Text;
using Hangfire.Dashboard;
using Microsoft.AspNetCore.Http;

namespace ShockAuto.Jobs.Dashboard;

public class BasicAuthDashboardFilter : IDashboardAuthorizationFilter
{
    private readonly byte[] _usernameHash;
    private readonly byte[] _passwordHash;

    public BasicAuthDashboardFilter(string username, string password)
    {
        _usernameHash = SHA256.HashData(Encoding.UTF8.GetBytes(username));
        _passwordHash = SHA256.HashData(Encoding.UTF8.GetBytes(password));
    }

    public bool Authorize(DashboardContext context)
    {
        HttpContext httpContext = context.GetHttpContext();
        if (IsAuthorized(httpContext.Request.Headers.Authorization))
            return true;

        httpContext.Response.Headers.WWWAuthenticate = "Basic realm=\"Hangfire\", charset=\"UTF-8\"";
        return false;
    }

    private bool IsAuthorized(string? authorizationHeader)
    {
        if (!AuthenticationHeaderValue.TryParse(authorizationHeader, out AuthenticationHeaderValue? header))
            return false;

        if (!header.Scheme.Equals("Basic", StringComparison.OrdinalIgnoreCase) || header.Parameter is null)
            return false;

        string credentials;
        try
        {
            credentials = Encoding.UTF8.GetString(Convert.FromBase64String(header.Parameter));
        }
        catch (FormatException)
        {
            return false;
        }

        int separatorIndex = credentials.IndexOf(':');
        if (separatorIndex < 0)
            return false;

        byte[] usernameHash = SHA256.HashData(Encoding.UTF8.GetBytes(credentials[..separatorIndex]));
        byte[] passwordHash = SHA256.HashData(Encoding.UTF8.GetBytes(credentials[(separatorIndex + 1)..]));
        bool usernameMatches = CryptographicOperations.FixedTimeEquals(usernameHash, _usernameHash);
        bool passwordMatches = CryptographicOperations.FixedTimeEquals(passwordHash, _passwordHash);
        return usernameMatches & passwordMatches;
    }
}
