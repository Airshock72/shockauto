using Mediator;
using Microsoft.Extensions.Logging;
using ShockAuto.Application.Common;
using ShockAuto.Application.Interfaces.Repositories;

namespace ShockAuto.Application.Features.JobHandlers.ExpireApplications;

public class ExpireApplicationsJobCommandHandler : IRequestHandler<ExpireApplicationsJobCommand, Result>
{
    private readonly IApplicationRepository _applicationRepository;
    private readonly ILogger<ExpireApplicationsJobCommandHandler> _logger;

    public ExpireApplicationsJobCommandHandler(IApplicationRepository applicationRepository, ILogger<ExpireApplicationsJobCommandHandler> logger)
    {
        _applicationRepository = applicationRepository;
        _logger = logger;
    }

    public async ValueTask<Result> Handle(ExpireApplicationsJobCommand request, CancellationToken cancellationToken)
    {
        int expiredCount = await _applicationRepository.ExpireApplications(DateTime.Now, cancellationToken);

        _logger.LogInformation("Applications expired. Count: {ExpiredCount}", expiredCount);
        return Result.Ok();
    }
}
