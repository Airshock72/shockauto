using Mediator;
using ShockAuto.Application.Common;
using ShockAuto.Application.Interfaces.Repositories;
using ShockAuto.Domain.Enums;

namespace ShockAuto.Application.Features.ApplicationHandlers.GetApplicationStatusCounts;

public class GetApplicationStatusCountsQueryHandler : IRequestHandler<GetApplicationStatusCountsQuery, Result>
{
    private readonly IApplicationRepository _applicationRepository;

    public GetApplicationStatusCountsQueryHandler(IApplicationRepository applicationRepository)
    {
        _applicationRepository = applicationRepository;
    }

    public async ValueTask<Result> Handle(GetApplicationStatusCountsQuery request, CancellationToken cancellationToken)
    {
        Dictionary<ApplicationStatus, int> statusCounts = await _applicationRepository.GetUserApplicationStatusCounts(request.UserId, cancellationToken);

        Dictionary<ApplicationStatus, int> response = Enum.GetValues<ApplicationStatus>()
            .ToDictionary(status => status, status => statusCounts.GetValueOrDefault(status));

        return Result.Ok(response);
    }
}
