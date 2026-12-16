using Mediator;
using ShockAuto.Application.Common;

namespace ShockAuto.Application.Features.ApplicationHandlers.ChangeApplicationFavourite;

public record ChangeApplicationFavouriteCommand : AuthenticatedRequest, IRequest<Result>
{
    public required Guid Id { get; init; }
    public required bool IsFavourite { get; init; }
}
