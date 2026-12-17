using Mediator;
using ShockAuto.Application.Common;
using ShockAuto.Application.Interfaces.Repositories;
using ShockAuto.Domain.Entities;

namespace ShockAuto.Application.Features.CustomsTariffHandlers.GetCustomsTariff;

public class GetCustomsTariffQueryHandler : IRequestHandler<GetCustomsTariffQuery, Result>
{
    private readonly ICustomsTariffRepository _customsTariffRepository;

    public GetCustomsTariffQueryHandler(ICustomsTariffRepository customsTariffRepository)
    {
        _customsTariffRepository = customsTariffRepository;
    }

    public async ValueTask<Result> Handle(GetCustomsTariffQuery request, CancellationToken cancellationToken)
    {
        DateOnly today = DateOnly.FromDateTime(DateTime.Now);
        CustomsTariff? tariff = await _customsTariffRepository.GetCurrent(today, cancellationToken);
        if (tariff is null)
            return Result.NotFound("customsTariffNotFound");

        return Result.Ok(ToCustomsTariffResponse(tariff));
    }

    private static GetCustomsTariffResponse ToCustomsTariffResponse(CustomsTariff tariff) => new()
    {
        ValidFrom = tariff.ValidFrom,
        Excise = new GetCustomsTariffResponseExcise
        {
            BaseRate = tariff.ExciseBaseRate,
            AgedRate = tariff.ExciseAgedRate,
            BaseRateMaxAge = tariff.ExciseBaseRateMaxAge,
            ClassicMinAge = tariff.ExciseClassicMinAge,
            ClassicRate = tariff.ExciseClassicRate,
            HybridRateFactor = tariff.ExciseHybridRateFactor,
            HybridMaxAge = tariff.ExciseHybridMaxAge,
            RightHandFactor = tariff.ExciseRightHandFactor,
            ElectricRightHandAmount = tariff.ExciseElectricRightHandAmount
        },
        ImportDuty = new GetCustomsTariffResponseImportDuty
        {
            BaseRate = tariff.ImportDutyBaseRate,
            AgeRate = tariff.ImportDutyAgeRate
        },
        Fees = new GetCustomsTariffResponseFees
        {
            CustomsService = tariff.CustomsServiceFee,
            Registration = tariff.RegistrationFee,
            ExpertAssessment = tariff.ExpertAssessmentFee,
            CustomsDeclaration = tariff.CustomsDeclarationFee,
            InternalTransit = tariff.InternalTransitFee
        },
        RegistrationMultipliers = new GetCustomsTariffResponseRegistrationMultipliers
        {
            Single = tariff.SingleRegistrationMultiplier,
            Double = tariff.DoubleRegistrationMultiplier
        }
    };
}
