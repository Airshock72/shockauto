namespace ShockAuto.Application.Interfaces.Services;

// Rate is GEL for 1 unit of the currency
public record NbgExchangeRate(string CurrencyCode, decimal Rate, DateOnly ValidFrom);

public interface INbgService
{
    public Task<List<NbgExchangeRate>> GetExchangeRates(IEnumerable<string> currencyCodes, DateOnly date, CancellationToken cancellationToken = default);
}
