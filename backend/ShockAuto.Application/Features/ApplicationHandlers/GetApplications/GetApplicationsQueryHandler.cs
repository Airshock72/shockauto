using Mediator;
using ShockAuto.Application.Common;
using ShockAuto.Application.Interfaces.Repositories;
using ApplicationEntity = ShockAuto.Domain.Entities.Application;

namespace ShockAuto.Application.Features.ApplicationHandlers.GetApplications;

public class GetApplicationsQueryHandler : IRequestHandler<GetApplicationsQuery, Result>
{
    private readonly IApplicationRepository _applicationRepository;

    public GetApplicationsQueryHandler(IApplicationRepository applicationRepository)
    {
        _applicationRepository = applicationRepository;
    }

    public async ValueTask<Result> Handle(GetApplicationsQuery request, CancellationToken cancellationToken)
    {
        IEnumerable<ApplicationEntity> applications = await _applicationRepository.GetUserApplications(request.UserId, request.Status, cancellationToken);

        GetApplicationsResponse[] response = applications
            .Select(ToApplicationResponse)
            .ToArray();

        return Result.Ok(response);
    }

    private static GetApplicationsResponse ToApplicationResponse(ApplicationEntity application) => new()
    {
        Id = application.Id,
        Status = application.Status,
        Category = application.Category,
        IsForSale = application.IsForSale,

        ManufacturerName = application.Manufacturer.Name,
        ModelName = application.Model.Name,
        Year = application.Year,
        FuelType = application.FuelType,
        TransmissionType = application.TransmissionType,
        EngineDisplacement = application.EngineDisplacement,
        DriveTrain = application.DriveTrain,
        ExteriorColor = application.ExteriorColor,
        IsLeftSteeringWheel = application.IsLeftSteeringWheel,
        Mileage = application.Mileage,
        IsKm = application.IsKm,

        LocationNameKa = application.Location.NameKa,
        LocationNameEn = application.Location.NameEn,
        IsCustomsCleared = application.IsCustomsCleared,

        ImageUrls = application.Images
            .OrderBy(image => image.Order)
            .Select(image => image.Url)
            .ToArray(),

        Price = application.Price,
        CurrencyCode = application.Currency.Code,
        IsPriceNegotiable = application.IsPriceNegotiable,

        DateCreated = application.DateCreated,
        DateExpires = application.DateExpires
    };
}
