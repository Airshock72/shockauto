using Mediator;
using ShockAuto.Application.Common;
using ShockAuto.Application.Interfaces.Repositories;
using ShockAuto.Domain.Entities;

namespace ShockAuto.Application.Features.ExchangeRateHandlers.GetExchangeRates;

public class GetExchangeRatesQueryHandler : IRequestHandler<GetExchangeRatesQuery, Result>
{
    private readonly IExchangeRateRepository _exchangeRateRepository;

    public GetExchangeRatesQueryHandler(IExchangeRateRepository exchangeRateRepository)
    {
        _exchangeRateRepository = exchangeRateRepository;
    }

    public async ValueTask<Result> Handle(GetExchangeRatesQuery request, CancellationToken cancellationToken)
    {
        DateOnly today = DateOnly.FromDateTime(DateTime.Now);
        IEnumerable<ExchangeRate> rates = await _exchangeRateRepository.GetCurrentRates(today, cancellationToken);

        GetExchangeRatesResponse[] response = rates
            .Select(ToExchangeRateResponse)
            .ToArray();

        return Result.Ok(response);
    }

    private static GetExchangeRatesResponse ToExchangeRateResponse(ExchangeRate rate) => new()
    {
        CurrencyCode = rate.CurrencyCode,
        Rate = rate.Rate,
        ValidFrom = rate.ValidFrom
    };
}
