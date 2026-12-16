using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Storage;
using ShockAuto.Application.Interfaces.Repositories;
using ShockAuto.Domain.Enums;
using ShockAuto.Persistence.Repositories.Common;
using ApplicationEntity = ShockAuto.Domain.Entities.Application;

namespace ShockAuto.Persistence.Repositories;

internal class ApplicationRepository(AppDbContext context) : BaseRepository<ApplicationEntity, Guid>(context), IApplicationRepository
{
    public async Task<ApplicationEntity?> GetDetails(Guid id, CancellationToken cancellationToken)
    {
        return await _context.Applications
            .AsNoTracking()
            .Where(a => a.Id == id && !a.IsDeleted)
            .Include(a => a.Manufacturer)
            .Include(a => a.Model)
            .Include(a => a.Location)
            .Include(a => a.Currency)
            .Include(a => a.User)
            .Include(a => a.Images.OrderBy(i => i.Order))
            .AsSplitQuery()
            .FirstOrDefaultAsync(cancellationToken);
    }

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

    public async Task<bool> AddWithinUserLimit(ApplicationEntity application, int limit, CancellationToken cancellationToken)
    {
        await using IDbContextTransaction transaction = await _context.Database.BeginTransactionAsync(cancellationToken);

        // UPDLOCK + HOLDLOCK holds a key-range lock on the user's rows until commit, so concurrent creates
        // for the same user wait here and count only after the previous insert is committed.
        // INDEX(IX_Applications_UserId) forces a seek on that index, so the lock covers only this user's range
        // and never other users' rows (a clustered scan would lock the whole scanned range).
        // Same rule as the pre-check in CreateApplicationCommandHandler: every non-deleted application counts.
        int count = await _context.Database
            .SqlQuery<int>($"SELECT COUNT(*) AS [Value] FROM [Applications] WITH (UPDLOCK, HOLDLOCK, INDEX(IX_Applications_UserId)) WHERE [UserId] = {application.UserId} AND [IsDeleted] = 0")
            .SingleAsync(cancellationToken);

        if (count >= limit)
            return false;

        await _context.Applications.AddAsync(application, cancellationToken);
        await _context.SaveChangesAsync(cancellationToken);
        await transaction.CommitAsync(cancellationToken);

        return true;
    }
}
