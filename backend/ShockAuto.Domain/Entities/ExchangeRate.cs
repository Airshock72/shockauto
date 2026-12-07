namespace ShockAuto.Domain.Entities;

public class ExchangeRate
{
    public int Id { get; set; }
    public required string CurrencyCode { get; set; }

    public required decimal Rate { get; set; }

    public required DateOnly ValidFrom { get; set; }

    public DateTime DateCreated { get; set; } = DateTime.Now;
}
