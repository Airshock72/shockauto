using Microsoft.EntityFrameworkCore;
using ShockAuto.Application.Interfaces.Repositories;
using ShockAuto.Domain.Entities;
using ShockAuto.Persistence.Repositories.Common;

namespace ShockAuto.Persistence.Repositories;

internal class FavouriteApplicationRepository(AppDbContext context) : BaseRepository<FavouriteApplication, int>(context), IFavouriteApplicationRepository
{
    public async Task<FavouriteApplication?> GetUserFavourite(Guid userId, Guid applicationId, CancellationToken cancellationToken)
    {
        return await _context.FavouriteApplications
            .FirstOrDefaultAsync(f => f.UserId == userId && f.ApplicationId == applicationId, cancellationToken);
    }

    public async Task<IEnumerable<FavouriteApplication>> GetUserFavourites(Guid userId, CancellationToken cancellationToken)
    {
        return await _context.FavouriteApplications
            .AsNoTracking()
            .Where(f => f.UserId == userId && !f.Application.IsDeleted)
            .Include(f => f.Application).ThenInclude(a => a.Manufacturer)
            .Include(f => f.Application).ThenInclude(a => a.Model)
            .Include(f => f.Application).ThenInclude(a => a.Currency)
            .Include(f => f.Application).ThenInclude(a => a.Images.OrderBy(i => i.Order).Take(1))
            .OrderByDescending(f => f.DateCreated)
            .ToListAsync(cancellationToken);
    }
}
