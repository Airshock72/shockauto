using ShockAuto.Domain.Enums;

namespace ShockAuto.Application.Features.ListHandlers.GetLocations;

public record GetLocationsResponse
{
    public int Id { get; init; }
    public required string NameKa { get; init; }
    public required string NameEn { get; init; }
    public CargoLocation Type { get; init; }
}
