using Mediator;
using Microsoft.Extensions.Logging;
using ShockAuto.Application.Common;
using ShockAuto.Application.Interfaces.Repositories;
using ShockAuto.Application.Interfaces.Repositories.Common;
using ShockAuto.Application.Interfaces.Services;
using ShockAuto.Domain.Entities;

namespace ShockAuto.Application.Features.JobHandlers.SyncExchangeRates;

public class SyncExchangeRatesJobCommandHandler : IRequestHandler<SyncExchangeRatesJobCommand, Result>
{
    private static readonly string[] CurrencyCodes = ["USD"];

    private readonly INbgService _nbgService;
    private readonly IExchangeRateRepository _exchangeRateRepository;
    private readonly IUnitOfWork _unitOfWork;
    private readonly ILogger<SyncExchangeRatesJobCommandHandler> _logger;

    public SyncExchangeRatesJobCommandHandler(
        INbgService nbgService,
        IExchangeRateRepository exchangeRateRepository,
        IUnitOfWork unitOfWork,
        ILogger<SyncExchangeRatesJobCommandHandler> logger)
    {
        _nbgService = nbgService;
        _exchangeRateRepository = exchangeRateRepository;
        _unitOfWork = unitOfWork;
        _logger = logger;
    }

    public async ValueTask<Result> Handle(SyncExchangeRatesJobCommand request, CancellationToken cancellationToken)
    {
        DateOnly today = DateOnly.FromDateTime(DateTime.Now);
        List<NbgExchangeRate> rates = await _nbgService.GetExchangeRates(CurrencyCodes, today.AddDays(1), cancellationToken);

        int addedCount = 0;
        foreach (NbgExchangeRate rate in rates)
        {
            bool exists = await _exchangeRateRepository.Exists(
                x => x.CurrencyCode == rate.CurrencyCode && x.ValidFrom == rate.ValidFrom, cancellationToken);
            if (exists)
                continue;

            await _exchangeRateRepository.Add(new ExchangeRate
            {
                CurrencyCode = rate.CurrencyCode,
                Rate = rate.Rate,
                ValidFrom = rate.ValidFrom
            }, cancellationToken);
            addedCount++;
        }

        await _unitOfWork.Commit(cancellationToken);

        _logger.LogInformation("Exchange rates synced. Received: {ReceivedCount}, Added: {AddedCount}", rates.Count, addedCount);
        return Result.Ok();
    }
}
