using Hangfire;
using Mediator;
using ShockAuto.Application.Common;
using ShockAuto.Application.Interfaces.Services;

namespace ShockAuto.Jobs;

public class HangfireJobScheduler : IBackgroundJobScheduler
{
    private readonly IBackgroundJobClient _backgroundJobClient;

    public HangfireJobScheduler(IBackgroundJobClient backgroundJobClient)
    {
        _backgroundJobClient = backgroundJobClient;
    }

    public string Enqueue<TJob>(TJob job) where TJob : IRequest<Result>, new()
    {
        return _backgroundJobClient.Enqueue<JobDispatcher<TJob>>(x => x.Dispatch(job, CancellationToken.None));
    }
}
