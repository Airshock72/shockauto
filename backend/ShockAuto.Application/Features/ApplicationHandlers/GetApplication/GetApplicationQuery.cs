using Mediator;
using ShockAuto.Application.Common;

namespace ShockAuto.Application.Features.ApplicationHandlers.GetApplication;

public record GetApplicationQuery : AuthenticatedRequest, IRequest<Result>
{
    public required Guid Id { get; init; }
}
