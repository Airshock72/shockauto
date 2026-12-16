using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using ShockAuto.Domain.Entities;

namespace ShockAuto.Persistence.Configurations;

public class FavouriteApplicationConfiguration : IEntityTypeConfiguration<FavouriteApplication>
{
    public void Configure(EntityTypeBuilder<FavouriteApplication> builder)
    {
        builder.HasOne(x => x.User).WithMany().HasForeignKey(x => x.UserId).OnDelete(DeleteBehavior.Restrict);
        builder.HasOne(x => x.Application).WithMany().HasForeignKey(x => x.ApplicationId).OnDelete(DeleteBehavior.Cascade);

        builder.HasIndex(x => new { x.UserId, x.ApplicationId }).IsUnique();
    }
}
