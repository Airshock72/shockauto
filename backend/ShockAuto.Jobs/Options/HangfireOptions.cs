namespace ShockAuto.Jobs.Options;

public record HangfireOptions
{
    public string Username { get; init; } = null!;
    public string Password { get; init; } = null!;
}
