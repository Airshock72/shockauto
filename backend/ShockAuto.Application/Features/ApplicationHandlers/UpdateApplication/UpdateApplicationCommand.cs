using Mediator;
using ShockAuto.Application.Common;
using ShockAuto.Domain.Enums;

namespace ShockAuto.Application.Features.ApplicationHandlers.UpdateApplication;

public record UpdateApplicationCommand : AuthenticatedRequest, IRequest<Result>
{
    public required Guid Id { get; init; }

    public required VehicleCategory Category { get; init; }
    public required bool IsForSale { get; init; }

    public bool? IsDaily { get; init; }
    public bool? WithDriver { get; init; }
    public bool? WithBuyoutOption { get; init; }
    public bool? IsInsured { get; init; }
    public bool? ForTaxi { get; init; }

    // ძირითადი მახასიათებლები
    public required int ManufacturerId { get; init; }
    public required int ModelId { get; init; }
    public required int Year { get; init; }
    public string? TrimLevel { get; init; }
    public required Fuel FuelType { get; init; }
    public required VehicleBody? BodyType { get; init; }
    public required int CylinderCount { get; init; }
    public required decimal? EngineDisplacement { get; init; }
    public bool? HasTurbo { get; init; }

    public required int Mileage { get; init; }
    public required bool IsKm { get; init; }
    public required bool IsLeftSteeringWheel { get; init; }
    public required Transmission TransmissionType { get; init; }
    public required DriveTrain DriveTrain { get; init; }
    public required int DoorsCount { get; init; }
    public bool? HasThirdRowSeats { get; init; }
    public bool? HasCatalyticConverter { get; init; }
    public required int HasAirbags { get; init; }
    public required ExteriorColor ExteriorColor { get; init; }
    public required InteriorColor InteriorColor { get; init; }
    public required InteriorMaterial InteriorMaterial { get; init; }

    public bool? HasPowerSteering { get; init; }
    public bool? HasOnBoardComputer { get; init; }
    public bool? HasAirConditioning { get; init; }
    public bool? HasParkingSensors { get; init; }
    public bool? HasRearViewCamera { get; init; }
    public bool? HasPowerWindows { get; init; }
    public bool? HasClimateControl { get; init; }
    public bool? HasCruiseControl { get; init; }
    public bool? HasStartStopSystem { get; init; }
    public bool? HasSunroof { get; init; }
    public bool? HasHeatedSeats { get; init; }
    public bool? HasSeatMemory { get; init; }
    public bool? HasAbs { get; init; }
    public bool? HasTractionControl { get; init; }
    public bool? HasCentralLocking { get; init; }
    public bool? HasAlarm { get; init; }
    public bool? HasFogLights { get; init; }
    public bool? HasNavigationSystem { get; init; }
    public bool? HasAux { get; init; }
    public bool? HasBluetooth { get; init; }
    public bool? HasMultifunctionSteeringWheel { get; init; }
    public bool? HasAlloyWheels { get; init; }
    public bool? HasSpareTire { get; init; }
    public bool? IsAdaptedForPeopleWithDisabilities { get; init; }

    public string? Description { get; init; }

    // მდებარეობა და განბაჟება
    public required int LocationId { get; init; }
    public bool? IsCustomsCleared { get; init; }

    // ფოტო/ვიდეო — index 0 = cover. Each item is either the URL of an image the application already has (kept)
    // or a new image as "filename=1.png;data:image/png;base64,..." (uploaded). Existing images left out are deleted.
    public required IReadOnlyList<string> Images { get; init; }
    public string? YoutubeVideoUrl { get; init; }

    // ფასი
    public required decimal Price { get; init; }
    public required int CurrencyId { get; init; }
    public bool? IsPriceNegotiable { get; init; }

    // კონტაქტი
    public required string MobilePhone { get; init; }
}
