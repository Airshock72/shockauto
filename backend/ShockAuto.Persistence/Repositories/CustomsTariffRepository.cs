using Microsoft.EntityFrameworkCore;
using ShockAuto.Application.Interfaces.Repositories;
using ShockAuto.Domain.Entities;
using ShockAuto.Persistence.Repositories.Common;

namespace ShockAuto.Persistence.Repositories;

internal class CustomsTariffRepository(AppDbContext context) : BaseRepository<CustomsTariff, int>(context), ICustomsTariffRepository
{
    public async Task<CustomsTariff?> GetCurrent(DateOnly date, CancellationToken cancellationToken)
    {
        return await _context.CustomsTariffs
            .Where(x => x.ValidFrom <= date)
            .OrderByDescending(x => x.ValidFrom)
            .FirstOrDefaultAsync(cancellationToken);
    }
}
