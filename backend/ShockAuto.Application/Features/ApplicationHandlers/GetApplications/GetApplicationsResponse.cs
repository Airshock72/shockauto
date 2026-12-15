using ShockAuto.Domain.Enums;

namespace ShockAuto.Application.Features.ApplicationHandlers.GetApplications;

public record GetApplicationsResponse
{
    public required Guid Id { get; init; }
    public required ApplicationStatus Status { get; init; }
    public required VehicleCategory Category { get; init; }
    public required bool IsForSale { get; init; }

    public required string ManufacturerName { get; init; }
    public required string ModelName { get; init; }
    public required int Year { get; init; }
    public required Fuel FuelType { get; init; }
    public required Transmission TransmissionType { get; init; }
    public required decimal? EngineDisplacement { get; init; }
    public required DriveTrain DriveTrain { get; init; }
    public required ExteriorColor ExteriorColor { get; init; }
    public required bool IsLeftSteeringWheel { get; init; }
    public required int Mileage { get; init; }
    public required bool IsKm { get; init; }

    public required string LocationNameKa { get; init; }
    public required string LocationNameEn { get; init; }
    public bool? IsCustomsCleared { get; init; }

    public required string[] ImageUrls { get; init; }

    public required decimal Price { get; init; }
    public required string CurrencyCode { get; init; }
    public bool? IsPriceNegotiable { get; init; }

    public required DateTime DateCreated { get; init; }
    public required DateTime DateExpires { get; init; }
}
