using Mediator;
using ShockAuto.Application.Common;

namespace ShockAuto.Application.Features.JobHandlers.ExpireApplications;

public record ExpireApplicationsJobCommand : IRequest<Result>;
