using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using ShockAuto.Domain.Entities;

namespace ShockAuto.Persistence.Configurations;

public class CustomsTariffConfiguration : IEntityTypeConfiguration<CustomsTariff>
{
    public void Configure(EntityTypeBuilder<CustomsTariff> builder)
    {
        builder.Property(x => x.ExciseBaseRate).HasPrecision(18, 6);
        builder.Property(x => x.ExciseAgedRate).HasPrecision(18, 6);
        builder.Property(x => x.ExciseClassicRate).HasPrecision(18, 6);
        builder.Property(x => x.ExciseHybridRateFactor).HasPrecision(18, 6);
        builder.Property(x => x.ExciseRightHandFactor).HasPrecision(18, 6);
        builder.Property(x => x.ExciseElectricRightHandAmount).HasPrecision(18, 2);

        builder.Property(x => x.ImportDutyBaseRate).HasPrecision(18, 6);
        builder.Property(x => x.ImportDutyAgeRate).HasPrecision(18, 6);

        builder.Property(x => x.CustomsServiceFee).HasPrecision(18, 2);
        builder.Property(x => x.RegistrationFee).HasPrecision(18, 2);
        builder.Property(x => x.ExpertAssessmentFee).HasPrecision(18, 2);
        builder.Property(x => x.CustomsDeclarationFee).HasPrecision(18, 2);
        builder.Property(x => x.InternalTransitFee).HasPrecision(18, 2);

        builder.Property(x => x.SingleRegistrationMultiplier).HasPrecision(18, 6);
        builder.Property(x => x.DoubleRegistrationMultiplier).HasPrecision(18, 6);

        builder.HasIndex(x => x.ValidFrom).IsUnique();

        builder.HasData(
            new CustomsTariff
            {
                Id = 1,
                ValidFrom = new DateOnly(2026, 1, 1),
                ExciseBaseRate = 1.5m,
                ExciseAgedRate = 4.5m,
                ExciseBaseRateMaxAge = 6,
                ExciseClassicMinAge = 31,
                ExciseClassicRate = 1m,
                ExciseHybridRateFactor = 0.4m,
                ExciseHybridMaxAge = 6,
                ExciseRightHandFactor = 3m,
                ExciseElectricRightHandAmount = 3000m,
                ImportDutyBaseRate = 0.05m,
                ImportDutyAgeRate = 0.0025m,
                CustomsServiceFee = 150m,
                RegistrationFee = 200m,
                ExpertAssessmentFee = 30m,
                CustomsDeclarationFee = 50m,
                InternalTransitFee = 50m,
                SingleRegistrationMultiplier = 1m,
                DoubleRegistrationMultiplier = 2m
            }
        );
    }
}
