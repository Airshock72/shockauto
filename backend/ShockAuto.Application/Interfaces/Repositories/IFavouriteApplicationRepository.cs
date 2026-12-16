using ShockAuto.Application.Interfaces.Repositories.Common;
using ShockAuto.Domain.Entities;

namespace ShockAuto.Application.Interfaces.Repositories;

public interface IFavouriteApplicationRepository : IBaseRepository<FavouriteApplication, int>
{
    public Task<FavouriteApplication?> GetUserFavourite(Guid userId, Guid applicationId, CancellationToken cancellationToken);
    public Task<IEnumerable<FavouriteApplication>> GetUserFavourites(Guid userId, CancellationToken cancellationToken);
}
