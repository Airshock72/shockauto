using ShockAuto.Application.Interfaces.Repositories.Common;
using ShockAuto.Domain.Entities;

namespace ShockAuto.Application.Interfaces.Repositories;

public interface IExchangeRateRepository : IBaseRepository<ExchangeRate, int>
{
    public Task<IEnumerable<ExchangeRate>> GetCurrentRates(DateOnly date, CancellationToken cancellationToken);
}
