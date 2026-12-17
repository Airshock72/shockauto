using System.Resources;
using Mediator;
using ShockAuto.Application.Common;
using ShockAuto.Application.Interfaces.Repositories;
using ShockAuto.Application.Resources;
using ShockAuto.Domain.Enums;
using ApplicationEntity = ShockAuto.Domain.Entities.Application;

namespace ShockAuto.Application.Features.ApplicationHandlers.GetApplication;

public class GetApplicationQueryHandler : IRequestHandler<GetApplicationQuery, Result>
{
    private readonly IApplicationRepository _applicationRepository;
    private readonly ResourceManager _resourceManager;

    public GetApplicationQueryHandler(IApplicationRepository applicationRepository)
    {
        _applicationRepository = applicationRepository;
        _resourceManager = new ResourceManager(typeof(EnumTranslations));
    }

    public async ValueTask<Result> Handle(GetApplicationQuery request, CancellationToken cancellationToken)
    {
        ApplicationEntity? application = await _applicationRepository.GetDetails(request.Id, cancellationToken);
        if (application is null)
            return Result.NotFound("applicationNotFound");

        bool isOwner = application.UserId == request.UserId;
        if (!isOwner && application.Status != ApplicationStatus.Active)
            return Result.NotFound("applicationNotFound");

        return Result.Ok(ToApplicationResponse(application, isOwner));
    }

    private string Translate<TEnum>(TEnum value) where TEnum : struct, Enum =>
        _resourceManager.GetString(value.ToString()) ?? value.ToString();

    private GetApplicationResponse ToApplicationResponse(ApplicationEntity application, bool isOwner) => new()
    {
        Id = application.Id,
        Status = application.Status,
        Category = application.Category,
        IsForSale = application.IsForSale,
        IsOwner = isOwner,

        IsDaily = application.IsDaily,
        WithDriver = application.WithDriver,
        WithBuyoutOption = application.WithBuyoutOption,
        IsInsured = application.IsInsured,
        ForTaxi = application.ForTaxi,

        ManufacturerId = application.ManufacturerId,
        ManufacturerName = application.Manufacturer.Name,
        ModelId = application.ModelId,
        ModelName = application.Model.Name,
        Year = application.Year,
        TrimLevel = application.TrimLevel,
        FuelType = application.FuelType,
        FuelTypeNameKa = Translate(application.FuelType),
        FuelTypeNameEn = application.FuelType.ToString(),
        BodyType = application.BodyType,
        BodyTypeNameKa = application.BodyType is { } bodyType ? Translate(bodyType) : null,
        BodyTypeNameEn = application.BodyType?.ToString(),
        CylinderCount = application.CylinderCount,
        EngineDisplacement = application.EngineDisplacement,
        HasTurbo = application.HasTurbo,

        Mileage = application.Mileage,
        IsKm = application.IsKm,
        IsLeftSteeringWheel = application.IsLeftSteeringWheel,
        TransmissionType = application.TransmissionType,
        DriveTrain = application.DriveTrain,
        DoorsCount = application.DoorsCount,
        HasThirdRowSeats = application.HasThirdRowSeats,
        HasCatalyticConverter = application.HasCatalyticConverter,
        HasAirbags = application.HasAirbags,
        ExteriorColor = application.ExteriorColor,
        InteriorColor = application.InteriorColor,
        InteriorMaterial = application.InteriorMaterial,

        HasPowerSteering = application.HasPowerSteering,
        HasOnBoardComputer = application.HasOnBoardComputer,
        HasAirConditioning = application.HasAirConditioning,
        HasParkingSensors = application.HasParkingSensors,
        HasRearViewCamera = application.HasRearViewCamera,
        HasPowerWindows = application.HasPowerWindows,
        HasClimateControl = application.HasClimateControl,
        HasCruiseControl = application.HasCruiseControl,
        HasStartStopSystem = application.HasStartStopSystem,
        HasSunroof = application.HasSunroof,
        HasHeatedSeats = application.HasHeatedSeats,
        HasSeatMemory = application.HasSeatMemory,
        HasAbs = application.HasAbs,
        HasTractionControl = application.HasTractionControl,
        HasCentralLocking = application.HasCentralLocking,
        HasAlarm = application.HasAlarm,
        HasFogLights = application.HasFogLights,
        HasNavigationSystem = application.HasNavigationSystem,
        HasAux = application.HasAux,
        HasBluetooth = application.HasBluetooth,
        HasMultifunctionSteeringWheel = application.HasMultifunctionSteeringWheel,
        HasAlloyWheels = application.HasAlloyWheels,
        HasSpareTire = application.HasSpareTire,
        IsAdaptedForPeopleWithDisabilities = application.IsAdaptedForPeopleWithDisabilities,

        Description = application.Description,

        LocationId = application.LocationId,
        LocationNameKa = application.Location.NameKa,
        LocationNameEn = application.Location.NameEn,
        IsCustomsCleared = application.IsCustomsCleared,

        ImageUrls = application.Images
            .OrderBy(image => image.Order)
            .Select(image => image.Url)
            .ToArray(),
        YoutubeVideoUrl = application.YoutubeVideoUrl,

        Price = application.Price,
        CurrencyCode = application.Currency.Code,
        IsPriceNegotiable = application.IsPriceNegotiable,

        ContactName = $"{application.User.FirstName} {application.User.LastName}".Trim(),
        MobilePhone = application.MobilePhone,

        DateCreated = application.DateCreated,
        DateExpires = application.DateExpires
    };
}
