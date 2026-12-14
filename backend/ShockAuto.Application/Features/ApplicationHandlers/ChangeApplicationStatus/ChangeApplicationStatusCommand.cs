using Mediator;
using ShockAuto.Application.Common;
using ShockAuto.Domain.Enums;

namespace ShockAuto.Application.Features.ApplicationHandlers.ChangeApplicationStatus;

public record ChangeApplicationStatusCommand : AuthenticatedRequest, IRequest<Result>
{
    public required Guid Id { get; init; }
    public required ApplicationStatusAction Action { get; init; }
}
