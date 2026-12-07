using Microsoft.EntityFrameworkCore;
using ShockAuto.Application.Interfaces.Repositories;
using ShockAuto.Domain.Entities;
using ShockAuto.Persistence.Repositories.Common;

namespace ShockAuto.Persistence.Repositories;

internal class LocationRepository(AppDbContext context) : BaseRepository<Location, int>(context), ILocationRepository
{
    public async Task<IEnumerable<Location>> GetLocations(CancellationToken cancellationToken)
    {
        return await _context.Locations
            .OrderBy(l => l.Id)
            .ToListAsync(cancellationToken);
    }
}
