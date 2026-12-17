using Mediator;
using Microsoft.Extensions.Logging;
using ShockAuto.Application.Common;
using ShockAuto.Application.Features.ApplicationHandlers.CreateApplication;
using ShockAuto.Application.Features.JobHandlers.DeleteFiles;
using ShockAuto.Application.Interfaces.Repositories;
using ShockAuto.Application.Interfaces.Repositories.Common;
using ShockAuto.Application.Interfaces.Services;
using ShockAuto.Domain.Entities;
using ApplicationEntity = ShockAuto.Domain.Entities.Application;

namespace ShockAuto.Application.Features.ApplicationHandlers.UpdateApplication;

public class UpdateApplicationCommandHandler : IRequestHandler<UpdateApplicationCommand, Result>
{
    private const string ApplicationNotFoundError = "applicationNotFound";
    private const string InvalidImageError = "invalidImage";

    private readonly IApplicationRepository _applicationRepository;
    private readonly IUnitOfWork _unitOfWork;
    private readonly IFileStorageService _fileStorageService;
    private readonly IBackgroundJobScheduler _backgroundJobScheduler;
    private readonly ILogger<UpdateApplicationCommandHandler> _logger;

    public UpdateApplicationCommandHandler(
        IApplicationRepository applicationRepository,
        IUnitOfWork unitOfWork,
        IFileStorageService fileStorageService,
        IBackgroundJobScheduler backgroundJobScheduler,
        ILogger<UpdateApplicationCommandHandler> logger)
    {
        _applicationRepository = applicationRepository;
        _unitOfWork = unitOfWork;
        _fileStorageService = fileStorageService;
        _backgroundJobScheduler = backgroundJobScheduler;
        _logger = logger;
    }

    public async ValueTask<Result> Handle(UpdateApplicationCommand request, CancellationToken cancellationToken)
    {
        ApplicationEntity? application = await _applicationRepository.Get(request.Id, cancellationToken, x => x.Images);
        if (application is null || application.IsDeleted || application.UserId != request.UserId)
            return Result.NotFound(ApplicationNotFoundError);

        Dictionary<string, ApplicationImage> existingImages = application.Images.ToDictionary(image => image.Url);
        bool[] isExisting = request.Images.Select(existingImages.ContainsKey).ToArray();

        string[] keptUrls = request.Images.Where((_, index) => isExisting[index]).ToArray();
        if (keptUrls.Length != keptUrls.Distinct().Count())
            return Result.BadRequest(InvalidImageError);
        if (request.Images.Where((_, index) => !isExisting[index]).Any(image => !CreateApplicationValidator.IsValidImage(image)))
            return Result.BadRequest(InvalidImageError);

        string folder = $"applications/{application.Id}";
        Dictionary<int, Task<UploadedFile>> uploads = request.Images
            .Select((image, index) => (image, index))
            .Where(item => !isExisting[item.index])
            .ToDictionary(item => item.index, item => _fileStorageService.UploadImageAsync(item.image, folder, cancellationToken));

        ApplicationImage[] removedImages = application.Images
            .Where(image => !keptUrls.Contains(image.Url))
            .ToArray();

        try
        {
            await Task.WhenAll(uploads.Values);

            foreach (ApplicationImage image in removedImages)
                application.Images.Remove(image);

            for (int index = 0; index < request.Images.Count; index++)
            {
                if (isExisting[index])
                {
                    existingImages[request.Images[index]].Order = index;
                    continue;
                }

                UploadedFile uploaded = uploads[index].Result;
                application.Images.Add(new ApplicationImage
                {
                    ApplicationId = application.Id,
                    PublicId = uploaded.PublicId,
                    Url = uploaded.Url,
                    Order = index
                });
            }

            ApplyValues(application, request);
            application.DateModified = DateTime.Now;

            await _unitOfWork.Commit(cancellationToken);
        }
        catch
        {
            string[] uploadedPublicIds = uploads.Values
                .Where(upload => upload.IsCompletedSuccessfully)
                .Select(upload => upload.Result.PublicId)
                .ToArray();
            await DeleteImages(application.Id, uploadedPublicIds);
            throw;
        }

        await DeleteImages(application.Id, removedImages.Select(image => image.PublicId).ToArray());

        return Result.Ok();
    }

    private static void ApplyValues(ApplicationEntity application, UpdateApplicationCommand request)
    {
        application.Category = request.Category;
        application.IsForSale = request.IsForSale;
        application.IsDaily = request.IsDaily;
        application.WithDriver = request.WithDriver;
        application.WithBuyoutOption = request.WithBuyoutOption;
        application.IsInsured = request.IsInsured;
        application.ForTaxi = request.ForTaxi;

        application.ManufacturerId = request.ManufacturerId;
        application.ModelId = request.ModelId;
        application.Year = request.Year;
        application.TrimLevel = string.IsNullOrWhiteSpace(request.TrimLevel) ? null : request.TrimLevel.Trim();
        application.FuelType = request.FuelType;
        application.BodyType = request.BodyType;
        application.CylinderCount = request.CylinderCount;
        application.EngineDisplacement = request.EngineDisplacement;
        application.HasTurbo = request.HasTurbo;

        application.Mileage = request.Mileage;
        application.IsKm = request.IsKm;
        application.IsLeftSteeringWheel = request.IsLeftSteeringWheel;
        application.TransmissionType = request.TransmissionType;
        application.DriveTrain = request.DriveTrain;
        application.DoorsCount = request.DoorsCount;
        application.HasThirdRowSeats = request.HasThirdRowSeats;
        application.HasCatalyticConverter = request.HasCatalyticConverter;
        application.HasAirbags = request.HasAirbags;
        application.ExteriorColor = request.ExteriorColor;
        application.InteriorColor = request.InteriorColor;
        application.InteriorMaterial = request.InteriorMaterial;

        application.HasPowerSteering = request.HasPowerSteering;
        application.HasOnBoardComputer = request.HasOnBoardComputer;
        application.HasAirConditioning = request.HasAirConditioning;
        application.HasParkingSensors = request.HasParkingSensors;
        application.HasRearViewCamera = request.HasRearViewCamera;
        application.HasPowerWindows = request.HasPowerWindows;
        application.HasClimateControl = request.HasClimateControl;
        application.HasCruiseControl = request.HasCruiseControl;
        application.HasStartStopSystem = request.HasStartStopSystem;
        application.HasSunroof = request.HasSunroof;
        application.HasHeatedSeats = request.HasHeatedSeats;
        application.HasSeatMemory = request.HasSeatMemory;
        application.HasAbs = request.HasAbs;
        application.HasTractionControl = request.HasTractionControl;
        application.HasCentralLocking = request.HasCentralLocking;
        application.HasAlarm = request.HasAlarm;
        application.HasFogLights = request.HasFogLights;
        application.HasNavigationSystem = request.HasNavigationSystem;
        application.HasAux = request.HasAux;
        application.HasBluetooth = request.HasBluetooth;
        application.HasMultifunctionSteeringWheel = request.HasMultifunctionSteeringWheel;
        application.HasAlloyWheels = request.HasAlloyWheels;
        application.HasSpareTire = request.HasSpareTire;
        application.IsAdaptedForPeopleWithDisabilities = request.IsAdaptedForPeopleWithDisabilities;

        application.Description = string.IsNullOrWhiteSpace(request.Description) ? null : request.Description.Trim();

        application.LocationId = request.LocationId;
        application.IsCustomsCleared = request.IsCustomsCleared;

        application.YoutubeVideoUrl = string.IsNullOrWhiteSpace(request.YoutubeVideoUrl) ? null : request.YoutubeVideoUrl.Trim();

        application.Price = request.Price;
        application.CurrencyId = request.CurrencyId;
        application.IsPriceNegotiable = request.IsPriceNegotiable;

        application.MobilePhone = request.MobilePhone;
    }

    private async Task DeleteImages(Guid applicationId, string[] publicIds)
    {
        if (publicIds.Length == 0)
            return;

        string[] remaining;
        try
        {
            IReadOnlyList<string> notDeleted = await _fileStorageService.DeleteRangeAsync(publicIds, CancellationToken.None);
            if (notDeleted.Count == 0)
                return;

            remaining = notDeleted.ToArray();
        }
        catch (Exception exception)
        {
            _logger.LogWarning(exception, "Immediate deletion of images for application {ApplicationId} failed", applicationId);
            remaining = publicIds;
        }

        try
        {
            string jobId = _backgroundJobScheduler.Enqueue(new DeleteFilesJobCommand { PublicIds = remaining });
            _logger.LogWarning(
                "Deletion of {Count} image(s) of application {ApplicationId} was queued as job {JobId}: {PublicIds}",
                remaining.Length, applicationId, jobId, remaining);
        }
        catch (Exception exception)
        {
            _logger.LogError(
                exception,
                "Deletion of images of application {ApplicationId} could not be queued. Remove them manually: {PublicIds}",
                applicationId, remaining);
        }
    }
}
