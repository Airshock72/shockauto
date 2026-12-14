using FluentValidation;

namespace ShockAuto.Application.Features.ApplicationHandlers.ChangeApplicationStatus;

public class ChangeApplicationStatusValidator : AbstractValidator<ChangeApplicationStatusCommand>
{
    public ChangeApplicationStatusValidator()
    {
        RuleFor(x => x.Id)
            .NotEmpty();

        RuleFor(x => x.Action)
            .IsInEnum();
    }
}
