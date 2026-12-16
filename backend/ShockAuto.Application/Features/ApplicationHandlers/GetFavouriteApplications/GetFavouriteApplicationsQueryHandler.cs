using Mediator;
using ShockAuto.Application.Common;
using ShockAuto.Application.Interfaces.Repositories;
using ShockAuto.Domain.Entities;

namespace ShockAuto.Application.Features.ApplicationHandlers.GetFavouriteApplications;

public class GetFavouriteApplicationsQueryHandler : IRequestHandler<GetFavouriteApplicationsQuery, Result>
{
    private readonly IFavouriteApplicationRepository _favouriteApplicationRepository;

    public GetFavouriteApplicationsQueryHandler(IFavouriteApplicationRepository favouriteApplicationRepository)
    {
        _favouriteApplicationRepository = favouriteApplicationRepository;
    }

    public async ValueTask<Result> Handle(GetFavouriteApplicationsQuery request, CancellationToken cancellationToken)
    {
        IEnumerable<FavouriteApplication> favourites = await _favouriteApplicationRepository.GetUserFavourites(request.UserId, cancellationToken);

        GetFavouriteApplicationsResponse[] response = favourites
            .Select(ToFavouriteResponse)
            .ToArray();

        return Result.Ok(response);
    }

    private static GetFavouriteApplicationsResponse ToFavouriteResponse(FavouriteApplication favourite) => new()
    {
        Id = favourite.Application.Id,
        ManufacturerName = favourite.Application.Manufacturer.Name,
        ModelName = favourite.Application.Model.Name,
        ImageUrl = favourite.Application.Images
            .OrderBy(image => image.Order)
            .Select(image => image.Url)
            .FirstOrDefault(),
        Price = favourite.Application.Price,
        CurrencyCode = favourite.Application.Currency.Code
    };
}
