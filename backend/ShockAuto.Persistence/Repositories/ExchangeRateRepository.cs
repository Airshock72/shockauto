using ShockAuto.Application.Interfaces.Repositories;
using ShockAuto.Domain.Entities;
using ShockAuto.Persistence.Repositories.Common;

namespace ShockAuto.Persistence.Repositories;

internal class ExchangeRateRepository(AppDbContext context) : BaseRepository<ExchangeRate, int>(context), IExchangeRateRepository;
