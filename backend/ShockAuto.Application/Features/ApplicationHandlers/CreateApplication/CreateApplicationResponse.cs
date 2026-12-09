namespace ShockAuto.Application.Features.ApplicationHandlers.CreateApplication;

public record CreateApplicationResponse
{
    public required Guid Id { get; init; }
}
