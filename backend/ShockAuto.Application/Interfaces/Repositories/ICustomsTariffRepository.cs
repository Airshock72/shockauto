using ShockAuto.Application.Interfaces.Repositories.Common;
using ShockAuto.Domain.Entities;

namespace ShockAuto.Application.Interfaces.Repositories;

public interface ICustomsTariffRepository : IBaseRepository<CustomsTariff, int>
{
    public Task<CustomsTariff?> GetCurrent(DateOnly date, CancellationToken cancellationToken);
}
