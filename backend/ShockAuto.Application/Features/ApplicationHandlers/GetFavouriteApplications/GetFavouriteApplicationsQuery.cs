using Mediator;
using ShockAuto.Application.Common;

namespace ShockAuto.Application.Features.ApplicationHandlers.GetFavouriteApplications;

public record GetFavouriteApplicationsQuery : AuthenticatedRequest, IRequest<Result>;
