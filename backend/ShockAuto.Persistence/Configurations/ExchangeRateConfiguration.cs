using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using ShockAuto.Domain.Entities;

namespace ShockAuto.Persistence.Configurations;

public class ExchangeRateConfiguration : IEntityTypeConfiguration<ExchangeRate>
{
    public void Configure(EntityTypeBuilder<ExchangeRate> builder)
    {
        builder.Property(x => x.CurrencyCode).HasMaxLength(3);
        builder.Property(x => x.Rate).HasPrecision(18, 6);

        builder.HasIndex(x => new { x.CurrencyCode, x.ValidFrom }).IsUnique();
    }
}
