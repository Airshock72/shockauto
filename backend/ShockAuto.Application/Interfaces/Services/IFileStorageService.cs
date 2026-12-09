namespace ShockAuto.Application.Interfaces.Services;

public record UploadedFile(string PublicId, string Url);

public interface IFileStorageService
{
    public Task<UploadedFile> UploadImageAsync(string base64, string folder, CancellationToken cancellationToken = default);
    public Task<bool> DeleteAsync(string publicId, CancellationToken cancellationToken = default);

    /// <summary>
    /// Deletes several files in one call. Files that are already gone count as deleted.
    /// </summary>
    /// <returns>The public ids that could not be deleted.</returns>
    public Task<IReadOnlyList<string>> DeleteRangeAsync(IReadOnlyCollection<string> publicIds, CancellationToken cancellationToken = default);
}
