using Mediator;
using ShockAuto.Application.Common;
using ShockAuto.Application.Interfaces.Repositories;
using ShockAuto.Application.Interfaces.Repositories.Common;
using ShockAuto.Domain.Entities;
using ApplicationEntity = ShockAuto.Domain.Entities.Application;

namespace ShockAuto.Application.Features.ApplicationHandlers.ChangeApplicationFavourite;

public class ChangeApplicationFavouriteCommandHandler : IRequestHandler<ChangeApplicationFavouriteCommand, Result>
{
    private readonly IApplicationRepository _applicationRepository;
    private readonly IFavouriteApplicationRepository _favouriteApplicationRepository;
    private readonly IUnitOfWork _unitOfWork;

    public ChangeApplicationFavouriteCommandHandler(
        IApplicationRepository applicationRepository,
        IFavouriteApplicationRepository favouriteApplicationRepository,
        IUnitOfWork unitOfWork)
    {
        _applicationRepository = applicationRepository;
        _favouriteApplicationRepository = favouriteApplicationRepository;
        _unitOfWork = unitOfWork;
    }

    public async ValueTask<Result> Handle(ChangeApplicationFavouriteCommand request, CancellationToken cancellationToken)
    {
        FavouriteApplication? favourite = await _favouriteApplicationRepository.GetUserFavourite(request.UserId, request.Id, cancellationToken);

        if (!request.IsFavourite)
        {
            if (favourite is not null)
            {
                _favouriteApplicationRepository.Delete(favourite);
                await _unitOfWork.Commit(cancellationToken);
            }

            return Result.Ok();
        }

        if (favourite is not null)
            return Result.Ok();

        ApplicationEntity? application = await _applicationRepository.Get(request.Id, cancellationToken);

        if (application is null || application.IsDeleted)
            return Result.NotFound("applicationNotFound");

        await _favouriteApplicationRepository.Add(new FavouriteApplication
        {
            UserId = request.UserId,
            ApplicationId = application.Id
        }, cancellationToken);
        await _unitOfWork.Commit(cancellationToken);

        return Result.Ok();
    }
}
