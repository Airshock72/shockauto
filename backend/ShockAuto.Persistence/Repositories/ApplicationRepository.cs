using Microsoft.EntityFrameworkCore;
using ShockAuto.Application.Interfaces.Repositories;
using ShockAuto.Domain.Enums;
using ShockAuto.Persistence.Repositories.Common;
using ApplicationEntity = ShockAuto.Domain.Entities.Application;

namespace ShockAuto.Persistence.Repositories;

internal class ApplicationRepository(AppDbContext context) : BaseRepository<ApplicationEntity, Guid>(context), IApplicationRepository
{
    public async Task<IEnumerable<ApplicationEntity>> GetUserApplications(Guid userId, ApplicationStatus status, CancellationToken cancellationToken)
    {
        return await _context.Applications
            .AsNoTracking()
            .Where(a => a.UserId == userId && !a.IsDeleted && a.Status == status)
            .Include(a => a.Manufacturer)
            .Include(a => a.Model)
            .Include(a => a.Location)
            .Include(a => a.Currency)
            .Include(a => a.Images.OrderBy(i => i.Order))
            .OrderByDescending(a => a.DateCreated)
            .ToListAsync(cancellationToken);
    }

    public async Task<Dictionary<ApplicationStatus, int>> GetUserApplicationStatusCounts(Guid userId, CancellationToken cancellationToken)
    {
        return await _context.Applications
            .AsNoTracking()
            .Where(a => a.UserId == userId && !a.IsDeleted)
            .GroupBy(a => a.Status)
            .Select(group => new { Status = group.Key, Count = group.Count() })
            .ToDictionaryAsync(item => item.Status, item => item.Count, cancellationToken);
    }

    public async Task<int> ExpireApplications(DateTime now, CancellationToken cancellationToken)
    {
        return await _context.Applications
            .Where(a => !a.IsDeleted && a.Status == ApplicationStatus.Active && a.DateExpires <= now)
            .ExecuteUpdateAsync(setters => setters
                .SetProperty(a => a.Status, ApplicationStatus.Expired)
                .SetProperty(a => a.DateModified, now), cancellationToken);
    }
}
