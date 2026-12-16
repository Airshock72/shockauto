using ShockAuto.Domain.Entities.Common;

namespace ShockAuto.Domain.Entities;

public class FavouriteApplication : AuditableEntity
{
    public int Id { get; set; }

    public required Guid UserId { get; set; }
    public virtual User User { get; set; } = null!;

    public required Guid ApplicationId { get; set; }
    public virtual Application Application { get; set; } = null!;
}
