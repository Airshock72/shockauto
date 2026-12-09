using Hangfire;
using Mediator;
using ShockAuto.Application.Common;

namespace ShockAuto.Jobs;

public class JobDispatcher<TJob> where TJob : IRequest<Result>, new()
{
    private const int EnqueuedJobRetryAttempts = 20;

    private readonly ISender _sender;

    public JobDispatcher(ISender sender)
    {
        _sender = sender;
    }

    public Task Dispatch(CancellationToken cancellationToken)
    {
        return Dispatch(new TJob(), cancellationToken);
    }

    [AutomaticRetry(Attempts = EnqueuedJobRetryAttempts)]
    public async Task Dispatch(TJob job, CancellationToken cancellationToken)
    {
        Result result = await _sender.Send(job, cancellationToken);
        if (result.StatusCode >= 400)
            throw new InvalidOperationException($"{typeof(TJob).Name} failed with status {result.StatusCode}: {FormatData(result.Data)}");
    }

    private static string? FormatData(object? data) => data switch
    {
        IEnumerable<string> items => string.Join(", ", items),
        _ => data?.ToString()
    };
}
