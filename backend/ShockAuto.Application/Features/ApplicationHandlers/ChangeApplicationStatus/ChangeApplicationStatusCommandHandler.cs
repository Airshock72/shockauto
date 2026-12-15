using Mediator;
using ShockAuto.Application.Common;
using ShockAuto.Application.Interfaces.Repositories;
using ShockAuto.Application.Interfaces.Repositories.Common;
using ShockAuto.Domain.Enums;
using ApplicationEntity = ShockAuto.Domain.Entities.Application;

namespace ShockAuto.Application.Features.ApplicationHandlers.ChangeApplicationStatus;

public class ChangeApplicationStatusCommandHandler : IRequestHandler<ChangeApplicationStatusCommand, Result>
{
    private readonly IApplicationRepository _applicationRepository;
    private readonly IUnitOfWork _unitOfWork;

    public ChangeApplicationStatusCommandHandler(IApplicationRepository applicationRepository, IUnitOfWork unitOfWork)
    {
        _applicationRepository = applicationRepository;
        _unitOfWork = unitOfWork;
    }

    public async ValueTask<Result> Handle(ChangeApplicationStatusCommand request, CancellationToken cancellationToken)
    {
        ApplicationEntity? application = await _applicationRepository.Get(request.Id, cancellationToken);

        if (application is null || application.IsDeleted || application.UserId != request.UserId)
            return Result.NotFound("applicationNotFound");

        if (request.Action == ApplicationStatusAction.Delete)
        {
            application.IsDeleted = true;
            application.DateModified = DateTime.Now;
        }
        else
        {
            ApplicationStatus newStatus = request.Action switch
            {
                ApplicationStatusAction.Disable => ApplicationStatus.Disabled,
                _ => application.Status
            };

            if (newStatus != application.Status)
            {
                application.Status = newStatus;
                application.DateModified = DateTime.Now;
            }
        }

        await _unitOfWork.Commit(cancellationToken);

        return Result.Ok();
    }
}
