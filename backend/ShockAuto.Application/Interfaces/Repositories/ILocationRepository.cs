using ShockAuto.Application.Interfaces.Repositories.Common;
using ShockAuto.Domain.Entities;

namespace ShockAuto.Application.Interfaces.Repositories;

public interface ILocationRepository : IBaseRepository<Location, int>
{
    public Task<IEnumerable<Location>> GetLocations(CancellationToken cancellationToken);
}
