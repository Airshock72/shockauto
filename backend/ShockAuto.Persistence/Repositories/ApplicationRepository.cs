using ShockAuto.Application.Interfaces.Repositories;
using ShockAuto.Persistence.Repositories.Common;
using ApplicationEntity = ShockAuto.Domain.Entities.Application;

namespace ShockAuto.Persistence.Repositories;

internal class ApplicationRepository(AppDbContext context) : BaseRepository<ApplicationEntity, Guid>(context), IApplicationRepository;
