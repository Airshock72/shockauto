using Mediator;
using ShockAuto.Application.Common;

namespace ShockAuto.Jobs;

public class JobDispatcher<TJob> where TJob : IRequest<Result>, new()
{
    private readonly ISender _sender;

    public JobDispatcher(ISender sender)
    {
        _sender = sender;
    }

    public async Task Dispatch(CancellationToken cancellationToken)
    {
        Result result = await _sender.Send(new TJob(), cancellationToken);
        if (result.StatusCode >= 400)
            throw new InvalidOperationException($"{typeof(TJob).Name} failed with status {result.StatusCode}: {result.Data}");
    }
}
