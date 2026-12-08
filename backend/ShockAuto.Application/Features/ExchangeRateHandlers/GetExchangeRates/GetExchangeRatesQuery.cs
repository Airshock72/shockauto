using Mediator;
using ShockAuto.Application.Common;

namespace ShockAuto.Application.Features.ExchangeRateHandlers.GetExchangeRates;

public record GetExchangeRatesQuery : IRequest<Result>;
