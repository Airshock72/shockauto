using Mediator;
using ShockAuto.Application.Common;

namespace ShockAuto.Application.Interfaces.Services;

public interface IBackgroundJobScheduler
{
    public string Enqueue<TJob>(TJob job) where TJob : IRequest<Result>, new();
}
