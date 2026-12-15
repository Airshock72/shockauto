using Mediator;
using ShockAuto.Application.Common;
using ShockAuto.Domain.Enums;

namespace ShockAuto.Application.Features.ApplicationHandlers.GetApplications;

public record GetApplicationsQuery : AuthenticatedRequest, IRequest<Result>
{
    public ApplicationStatus Status { get; init; }
}
