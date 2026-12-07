using Mediator;
using ShockAuto.Application.Common;

namespace ShockAuto.Application.Features.JobHandlers.SyncExchangeRates;

public record SyncExchangeRatesJobCommand : IRequest<Result>;
