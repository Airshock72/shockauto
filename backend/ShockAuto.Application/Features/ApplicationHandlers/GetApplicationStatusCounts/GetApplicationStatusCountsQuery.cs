using Mediator;
using ShockAuto.Application.Common;

namespace ShockAuto.Application.Features.ApplicationHandlers.GetApplicationStatusCounts;

public record GetApplicationStatusCountsQuery : AuthenticatedRequest, IRequest<Result>;
