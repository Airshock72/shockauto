using Mediator;
using ShockAuto.Application.Common;

namespace ShockAuto.Application.Features.ApplicationHandlers.GetApplications;

public record GetApplicationsQuery : AuthenticatedRequest, IRequest<Result>;
