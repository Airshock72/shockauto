namespace ShockAuto.Application.Features.CustomsTariffHandlers.GetCustomsTariff;

public record GetCustomsTariffResponse
{
    public DateOnly ValidFrom { get; init; }
    public required GetCustomsTariffResponseExcise Excise { get; init; }
    public required GetCustomsTariffResponseImportDuty ImportDuty { get; init; }
    public required GetCustomsTariffResponseFees Fees { get; init; }
    public required GetCustomsTariffResponseRegistrationMultipliers RegistrationMultipliers { get; init; }
}

public record GetCustomsTariffResponseExcise
{
    public decimal BaseRate { get; init; }
    public decimal AgedRate { get; init; }
    public int BaseRateMaxAge { get; init; }
    public int ClassicMinAge { get; init; }
    public decimal ClassicRate { get; init; }
    public decimal HybridRateFactor { get; init; }
    public int HybridMaxAge { get; init; }
    public decimal RightHandFactor { get; init; }
    public decimal ElectricRightHandAmount { get; init; }
}

public record GetCustomsTariffResponseImportDuty
{
    public decimal BaseRate { get; init; }
    public decimal AgeRate { get; init; }
}

public record GetCustomsTariffResponseFees
{
    public decimal CustomsService { get; init; }
    public decimal Registration { get; init; }
    public decimal ExpertAssessment { get; init; }
    public decimal CustomsDeclaration { get; init; }
    public decimal InternalTransit { get; init; }
}

public record GetCustomsTariffResponseRegistrationMultipliers
{
    public decimal Single { get; init; }
    public decimal Double { get; init; }
}
