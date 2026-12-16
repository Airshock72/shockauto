namespace ShockAuto.Application.Features.ApplicationHandlers.GetFavouriteApplications;

public record GetFavouriteApplicationsResponse
{
    public required Guid Id { get; init; }
    public required string ManufacturerName { get; init; }
    public required string ModelName { get; init; }
    public string? ImageUrl { get; init; }
    public required decimal Price { get; init; }
    public required string CurrencyCode { get; init; }
}
