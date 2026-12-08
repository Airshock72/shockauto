namespace ShockAuto.Application.Features.ExchangeRateHandlers.GetExchangeRates;

public record GetExchangeRatesResponse
{
    public required string CurrencyCode { get; init; }
    public decimal Rate { get; init; }
    public DateOnly ValidFrom { get; init; }
}
