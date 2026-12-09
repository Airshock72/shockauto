using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using ShockAuto.Domain.Entities;

namespace ShockAuto.Persistence.Configurations;

public class CurrencyConfiguration : IEntityTypeConfiguration<Currency>
{
    public void Configure(EntityTypeBuilder<Currency> builder)
    {
        builder.HasData(
            new Currency { Id = 1, Name = "Georgian Lari", Code = "GEL", Country = "Georgia" },
            new Currency { Id = 2, Name = "US Dollar", Code = "USD", Country = "United States" }
        );
    }
}
