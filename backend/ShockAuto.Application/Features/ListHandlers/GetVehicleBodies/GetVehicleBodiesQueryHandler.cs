using System.Resources;
using Mediator;
using ShockAuto.Application.Common;
using ShockAuto.Application.Features.ListHandlers.Common;
using ShockAuto.Application.Resources;
using ShockAuto.Domain.Enums;

namespace ShockAuto.Application.Features.ListHandlers.GetVehicleBodies;

public class GetVehicleBodiesQueryHandler : IRequestHandler<GetVehicleBodiesQuery, Result>
{
    private readonly ResourceManager _resourceManager;

    public GetVehicleBodiesQueryHandler()
    {
        _resourceManager = new ResourceManager(typeof(EnumTranslations));
    }

    public ValueTask<Result> Handle(GetVehicleBodiesQuery request, CancellationToken cancellationToken)
    {
        GetEnumsResponse[] vehicleBodies = EnumsResponseMapper.From<VehicleBody>(_resourceManager);
        return ValueTask.FromResult(Result.Ok(vehicleBodies));
    }
}
