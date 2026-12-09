using Mediator;
using ShockAuto.Application.Common;

namespace ShockAuto.Application.Features.JobHandlers.DeleteFiles;

public record DeleteFilesJobCommand : IRequest<Result>
{
    public string[] PublicIds { get; init; } = [];
}
