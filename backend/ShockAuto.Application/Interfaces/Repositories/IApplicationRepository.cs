using ShockAuto.Application.Interfaces.Repositories.Common;
using ShockAuto.Domain.Enums;
using ApplicationEntity = ShockAuto.Domain.Entities.Application;

namespace ShockAuto.Application.Interfaces.Repositories;

public interface IApplicationRepository : IBaseRepository<ApplicationEntity, Guid>
{
    public Task<ApplicationEntity?> GetDetails(Guid id, CancellationToken cancellationToken);
    public Task<IEnumerable<ApplicationEntity>> GetUserApplications(Guid userId, ApplicationStatus status, CancellationToken cancellationToken);
    public Task<Dictionary<ApplicationStatus, int>> GetUserApplicationStatusCounts(Guid userId, CancellationToken cancellationToken);
    public Task<int> ExpireApplications(DateTime now, CancellationToken cancellationToken);
    public Task<bool> AddWithinUserLimit(ApplicationEntity application, int limit, CancellationToken cancellationToken);
}
