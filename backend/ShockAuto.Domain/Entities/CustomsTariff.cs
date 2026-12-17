namespace ShockAuto.Domain.Entities;

public class CustomsTariff
{
    public int Id { get; set; }
    public required DateOnly ValidFrom { get; set; }

    public required decimal ExciseBaseRate { get; set; }
    public required decimal ExciseAgedRate { get; set; }
    public required int ExciseBaseRateMaxAge { get; set; }
    public required int ExciseClassicMinAge { get; set; }
    public required decimal ExciseClassicRate { get; set; }
    public required decimal ExciseHybridRateFactor { get; set; }
    public required int ExciseHybridMaxAge { get; set; }
    public required decimal ExciseRightHandFactor { get; set; }
    public required decimal ExciseElectricRightHandAmount { get; set; }

    public required decimal ImportDutyBaseRate { get; set; }
    public required decimal ImportDutyAgeRate { get; set; }

    public required decimal CustomsServiceFee { get; set; }
    public required decimal RegistrationFee { get; set; }
    public required decimal ExpertAssessmentFee { get; set; }
    public required decimal CustomsDeclarationFee { get; set; }
    public required decimal InternalTransitFee { get; set; }

    public required decimal SingleRegistrationMultiplier { get; set; }
    public required decimal DoubleRegistrationMultiplier { get; set; }
}
