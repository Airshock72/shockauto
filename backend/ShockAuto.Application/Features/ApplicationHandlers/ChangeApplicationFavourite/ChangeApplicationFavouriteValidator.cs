using FluentValidation;

namespace ShockAuto.Application.Features.ApplicationHandlers.ChangeApplicationFavourite;

public class ChangeApplicationFavouriteValidator : AbstractValidator<ChangeApplicationFavouriteCommand>
{
    public ChangeApplicationFavouriteValidator()
    {
        RuleFor(x => x.Id)
            .NotEmpty();
    }
}
