using System.Net.Http.Json;
using ShockAuto.Application.Interfaces.Services;

namespace ShockAuto.Services.Services;

public class NbgService : INbgService
{
    private readonly HttpClient _httpClient;

    public NbgService(HttpClient httpClient)
    {
        _httpClient = httpClient;
    }

    public async Task<List<NbgExchangeRate>> GetExchangeRates(IEnumerable<string> currencyCodes, DateOnly date, CancellationToken cancellationToken = default)
    {
        // e.g. en/json/?currencies=USD&currencies=EUR&date=2026-12-05
        string currencies = string.Join("&", currencyCodes.Select(code => $"currencies={Uri.EscapeDataString(code)}"));
        string url = $"en/json/?{currencies}&date={date:yyyy-MM-dd}";

        List<NbgRatesResponse>? response = await _httpClient.GetFromJsonAsync<List<NbgRatesResponse>>(url, cancellationToken);
        if (response is null || response.Count == 0)
            throw new InvalidOperationException("NBG returned an empty exchange rate response.");

        return response
            .SelectMany(day => day.Currencies)
            .Select(currency => new NbgExchangeRate(
                currency.Code,
                currency.Rate / currency.Quantity,
                DateOnly.FromDateTime(currency.ValidFromDate.DateTime)))
            .ToList();
    }

    private record NbgRatesResponse(DateTimeOffset Date, List<NbgCurrencyResponse> Currencies);

    private record NbgCurrencyResponse(string Code, int Quantity, decimal Rate, DateTimeOffset ValidFromDate);
}
