using Mediator;
using Microsoft.Extensions.Logging;
using ShockAuto.Application.Common;
using ShockAuto.Application.Features.JobHandlers.DeleteFiles;
using ShockAuto.Application.Interfaces.Repositories;
using ShockAuto.Application.Interfaces.Services;
using ShockAuto.Domain.Entities;
using ShockAuto.Domain.Enums;
using ApplicationEntity = ShockAuto.Domain.Entities.Application;

namespace ShockAuto.Application.Features.ApplicationHandlers.CreateApplication;

public class CreateApplicationCommandHandler : IRequestHandler<CreateApplicationCommand, Result>
{
    private const string ApplicationLimitReachedError = "applicationLimitReached";

    private readonly IApplicationRepository _applicationRepository;
    private readonly IFileStorageService _fileStorageService;
    private readonly IBackgroundJobScheduler _backgroundJobScheduler;
    private readonly ILogger<CreateApplicationCommandHandler> _logger;

    public CreateApplicationCommandHandler(
        IApplicationRepository applicationRepository,
        IFileStorageService fileStorageService,
        IBackgroundJobScheduler backgroundJobScheduler,
        ILogger<CreateApplicationCommandHandler> logger)
    {
        _applicationRepository = applicationRepository;
        _fileStorageService = fileStorageService;
        _backgroundJobScheduler = backgroundJobScheduler;
        _logger = logger;
    }

    public async ValueTask<Result> Handle(CreateApplicationCommand request, CancellationToken cancellationToken)
    {
        int applicationsCount = await _applicationRepository.Count(x => x.UserId == request.UserId && !x.IsDeleted, cancellationToken);
        if (applicationsCount >= ApplicationEntity.MaxPerUser)
            return Result.BadRequest(ApplicationLimitReachedError);

        Guid applicationId = Guid.CreateVersion7();
        string folder = $"applications/{applicationId}";

        Task<UploadedFile>[] uploads = request.Images
            .Select(image => _fileStorageService.UploadImageAsync(image, folder, cancellationToken))
            .ToArray();

        try
        {
            UploadedFile[] uploadedImages = await Task.WhenAll(uploads);

            DateTime now = DateTime.Now;

            ApplicationEntity application = new()
            {
                Id = applicationId,
                DateCreated = now,
                DateExpires = now.AddDays(ApplicationEntity.ActiveDays),
                UserId = request.UserId,

                Category = request.Category,
                IsForSale = request.IsForSale,
                IsDaily = request.IsDaily,
                WithDriver = request.WithDriver,
                WithBuyoutOption = request.WithBuyoutOption,
                IsInsured = request.IsInsured,
                ForTaxi = request.ForTaxi,

                ManufacturerId = request.ManufacturerId,
                ModelId = request.ModelId,
                Year = request.Year,
                TrimLevel = string.IsNullOrWhiteSpace(request.TrimLevel) ? null : request.TrimLevel.Trim(),
                FuelType = request.FuelType,
                BodyType = request.BodyType,
                CylinderCount = request.CylinderCount,
                EngineDisplacement = request.EngineDisplacement,
                HasTurbo = request.HasTurbo,

                Mileage = request.Mileage,
                IsKm = request.IsKm,
                IsLeftSteeringWheel = request.IsLeftSteeringWheel,
                TransmissionType = request.TransmissionType,
                DriveTrain = request.DriveTrain,
                DoorsCount = request.DoorsCount,
                HasThirdRowSeats = request.HasThirdRowSeats,
                HasCatalyticConverter = request.HasCatalyticConverter,
                HasAirbags = request.HasAirbags,
                ExteriorColor = request.ExteriorColor,
                InteriorColor = request.InteriorColor,
                InteriorMaterial = request.InteriorMaterial,

                HasPowerSteering = request.HasPowerSteering,
                HasOnBoardComputer = request.HasOnBoardComputer,
                HasAirConditioning = request.HasAirConditioning,
                HasParkingSensors = request.HasParkingSensors,
                HasRearViewCamera = request.HasRearViewCamera,
                HasPowerWindows = request.HasPowerWindows,
                HasClimateControl = request.HasClimateControl,
                HasCruiseControl = request.HasCruiseControl,
                HasStartStopSystem = request.HasStartStopSystem,
                HasSunroof = request.HasSunroof,
                HasHeatedSeats = request.HasHeatedSeats,
                HasSeatMemory = request.HasSeatMemory,
                HasAbs = request.HasAbs,
                HasTractionControl = request.HasTractionControl,
                HasCentralLocking = request.HasCentralLocking,
                HasAlarm = request.HasAlarm,
                HasFogLights = request.HasFogLights,
                HasNavigationSystem = request.HasNavigationSystem,
                HasAux = request.HasAux,
                HasBluetooth = request.HasBluetooth,
                HasMultifunctionSteeringWheel = request.HasMultifunctionSteeringWheel,
                HasAlloyWheels = request.HasAlloyWheels,
                HasSpareTire = request.HasSpareTire,
                IsAdaptedForPeopleWithDisabilities = request.IsAdaptedForPeopleWithDisabilities,

                Description = string.IsNullOrWhiteSpace(request.Description) ? null : request.Description.Trim(),

                LocationId = request.LocationId,
                IsCustomsCleared = request.IsCustomsCleared,

                Images = uploadedImages
                    .Select((image, index) => new ApplicationImage
                    {
                        ApplicationId = applicationId,
                        PublicId = image.PublicId,
                        Url = image.Url,
                        Order = index
                    })
                    .ToList(),
                YoutubeVideoUrl = string.IsNullOrWhiteSpace(request.YoutubeVideoUrl) ? null : request.YoutubeVideoUrl.Trim(),

                Price = request.Price,
                CurrencyId = request.CurrencyId,
                IsPriceNegotiable = request.IsPriceNegotiable,

                MobilePhone = request.MobilePhone,

                Status = ApplicationStatus.Active
            };

            bool isAdded = await _applicationRepository.AddWithinUserLimit(application, ApplicationEntity.MaxPerUser, cancellationToken);
            if (!isAdded)
            {
                await CompensateUploadedImages(applicationId, uploads);
                return Result.BadRequest(ApplicationLimitReachedError);
            }

            return Result.Ok(new CreateApplicationResponse { Id = applicationId });
        }
        catch
        {
            await CompensateUploadedImages(applicationId, uploads);
            throw;
        }
    }
    
    private async Task CompensateUploadedImages(Guid applicationId, IEnumerable<Task<UploadedFile>> uploads)
    {
        string[] publicIds = uploads
            .Where(upload => upload.IsCompletedSuccessfully)
            .Select(upload => upload.Result.PublicId)
            .ToArray();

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
            _logger.LogWarning(exception, "Immediate cleanup of uploaded images for application {ApplicationId} failed", applicationId);
            remaining = publicIds;
        }

        ScheduleImageDeletion(applicationId, remaining);
    }

    private void ScheduleImageDeletion(Guid applicationId, string[] publicIds)
    {
        try
        {
            string jobId = _backgroundJobScheduler.Enqueue(new DeleteFilesJobCommand { PublicIds = publicIds });
            _logger.LogWarning(
                "Application {ApplicationId} was not created; deletion of {Count} uploaded image(s) was queued as job {JobId}: {PublicIds}",
                applicationId, publicIds.Length, jobId, publicIds);
        }
        catch (Exception exception)
        {
            _logger.LogError(
                exception,
                "Application {ApplicationId} was not created and deletion of uploaded images could not be queued. Remove them manually: {PublicIds}",
                applicationId, publicIds);
        }
    }
}
