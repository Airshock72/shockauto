using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using ShockAuto.Domain.Entities;
using ShockAuto.Persistence.Extension;

namespace ShockAuto.Persistence.Configurations;

public class LocationConfiguration : IEntityTypeConfiguration<Location>
{
    public void Configure(EntityTypeBuilder<Location> builder)
    {
        builder.Property(x => x.NameEn).HasMaxLength(64);
        builder.Property(x => x.NameKa).HasMaxLength(64);
        builder.Property(x => x.Type).HasEnumStringConversion().HasMaxLength(32);
    }
}
