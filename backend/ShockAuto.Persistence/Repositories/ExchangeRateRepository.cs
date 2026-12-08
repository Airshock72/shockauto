using Microsoft.EntityFrameworkCore;
using ShockAuto.Application.Interfaces.Repositories;
using ShockAuto.Domain.Entities;
using ShockAuto.Persistence.Repositories.Common;

namespace ShockAuto.Persistence.Repositories;

internal class ExchangeRateRepository(AppDbContext context) : BaseRepository<ExchangeRate, int>(context), IExchangeRateRepository
{
    public async Task<IEnumerable<ExchangeRate>> GetCurrentRates(DateOnly date, CancellationToken cancellationToken)
    {
        return await _context.ExchangeRates
            .Where(x => x.ValidFrom <= date)
            .GroupBy(x => x.CurrencyCode)
            .Select(g => g.OrderByDescending(x => x.ValidFrom).First())
            .ToListAsync(cancellationToken);
    }
}
