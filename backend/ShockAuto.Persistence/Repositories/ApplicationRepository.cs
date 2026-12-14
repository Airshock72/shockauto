using Microsoft.EntityFrameworkCore;
using ShockAuto.Application.Interfaces.Repositories;
using ShockAuto.Persistence.Repositories.Common;
using ApplicationEntity = ShockAuto.Domain.Entities.Application;

namespace ShockAuto.Persistence.Repositories;

internal class ApplicationRepository(AppDbContext context) : BaseRepository<ApplicationEntity, Guid>(context), IApplicationRepository
{
    public async Task<IEnumerable<ApplicationEntity>> GetUserApplications(Guid userId, CancellationToken cancellationToken)
    {
        return await _context.Applications
            .AsNoTracking()
            .Where(a => a.UserId == userId && !a.IsDeleted)
            .Include(a => a.Manufacturer)
            .Include(a => a.Model)
            .Include(a => a.Location)
            .Include(a => a.Currency)
            .Include(a => a.Images.Where(i => i.Order == 0))
            .OrderByDescending(a => a.DateCreated)
            .ToListAsync(cancellationToken);
    }
}
