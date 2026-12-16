using FluentValidation;

namespace ShockAuto.Application.Features.ApplicationHandlers.GetApplication;

public class GetApplicationValidator : AbstractValidator<GetApplicationQuery>
{
    public GetApplicationValidator()
    {
        RuleFor(x => x.Id)
            .NotEmpty();
    }
}
