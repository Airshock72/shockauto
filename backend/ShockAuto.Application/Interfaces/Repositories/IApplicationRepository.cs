using ShockAuto.Application.Interfaces.Repositories.Common;
using ApplicationEntity = ShockAuto.Domain.Entities.Application;

namespace ShockAuto.Application.Interfaces.Repositories;

public interface IApplicationRepository : IBaseRepository<ApplicationEntity, Guid>
{
    public Task<IEnumerable<ApplicationEntity>> GetUserApplications(Guid userId, CancellationToken cancellationToken);
}
