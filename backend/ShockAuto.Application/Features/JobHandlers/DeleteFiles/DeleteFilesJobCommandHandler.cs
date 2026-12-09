using Mediator;
using Microsoft.Extensions.Logging;
using ShockAuto.Application.Common;
using ShockAuto.Application.Interfaces.Services;

namespace ShockAuto.Application.Features.JobHandlers.DeleteFiles;

public class DeleteFilesJobCommandHandler : IRequestHandler<DeleteFilesJobCommand, Result>
{
    private readonly IFileStorageService _fileStorageService;
    private readonly ILogger<DeleteFilesJobCommandHandler> _logger;

    public DeleteFilesJobCommandHandler(IFileStorageService fileStorageService, ILogger<DeleteFilesJobCommandHandler> logger)
    {
        _fileStorageService = fileStorageService;
        _logger = logger;
    }

    public async ValueTask<Result> Handle(DeleteFilesJobCommand request, CancellationToken cancellationToken)
    {
        IReadOnlyList<string> notDeleted = await _fileStorageService.DeleteRangeAsync(request.PublicIds, cancellationToken);
        if (notDeleted.Count > 0)
            return new Result(notDeleted, 500); // JobDispatcher throws on a failed result, so Hangfire retries the job

        _logger.LogInformation("Deleted {Count} file(s) from storage: {PublicIds}", request.PublicIds.Length, request.PublicIds);
        return Result.Ok();
    }
}
