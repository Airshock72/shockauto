using Mediator;
using ShockAuto.Application.Common;
using ShockAuto.Application.Interfaces.Repositories;
using ShockAuto.Domain.Entities;

namespace ShockAuto.Application.Features.ListHandlers.GetLocations;

public class GetLocationsQueryHandler : IRequestHandler<GetLocationsQuery, Result>
{
    private readonly ILocationRepository _locationRepository;

    public GetLocationsQueryHandler(ILocationRepository locationRepository)
    {
        _locationRepository = locationRepository;
    }

    public async ValueTask<Result> Handle(GetLocationsQuery request, CancellationToken cancellationToken)
    {
        IEnumerable<Location> locations = await _locationRepository.GetLocations(cancellationToken);

        GetLocationsResponse[] response = locations
            .Select(ToLocationResponse)
            .ToArray();

        return Result.Ok(response);
    }

    private static GetLocationsResponse ToLocationResponse(Location location) => new()
    {
        Id = location.Id,
        NameKa = location.NameKa,
        NameEn = location.NameEn,
        Type = location.Type
    };
}
