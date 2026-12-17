using System.Text.RegularExpressions;
using FluentValidation;
using ShockAuto.Application.Interfaces.Repositories;

namespace ShockAuto.Application.Features.ApplicationHandlers.CreateApplication;

public class CreateApplicationValidator : AbstractValidator<CreateApplicationCommand>
{
    private const int MinYear = 1900;
    private const int MaxCylinders = 12;
    private const decimal MinEngineDisplacement = 0.05m;
    private const decimal MaxEngineDisplacement = 13m;
    private const int MaxMileage = 1_000_000;
    private const int MinDoors = 2;
    private const int MaxDoors = 6;
    private const int MaxAirbags = 12;
    private const int MaxImages = 5;
    private const int MaxImageSizeBytes = 10 * 1024 * 1024;
    private const decimal MaxPrice = 100_000_000m;

    private static readonly string[] AllowedImageMimeTypes = ["image/jpeg", "image/png"];
    private static readonly Regex YoutubeUrlRegex = new(
        @"^(?:https?:\/\/)?(?:www\.|m\.|music\.)?(?:youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/|live\/)|youtu\.be\/)[\w-]{11}(?:[?&#/].*)?$",
        RegexOptions.Compiled);
    private static readonly Regex MobilePhoneRegex = new(@"^\d{9}$", RegexOptions.Compiled);

    public CreateApplicationValidator(
        IManufacturerRepository manufacturerRepository,
        IModelRepository modelRepository,
        ILocationRepository locationRepository,
        ICurrencyRepository currencyRepository)
    {
        RuleFor(x => x.Category).IsInEnum();

        // ძირითადი მახასიათებლები
        RuleFor(x => x.ManufacturerId)
            .GreaterThan(0)
            .MustAsync((id, cancellationToken) => manufacturerRepository.Exists(x => x.Id == id, cancellationToken))
            .WithMessage("manufacturerNotFound");
        RuleFor(x => x.ModelId)
            .GreaterThan(0)
            .MustAsync((command, id, cancellationToken) =>
                modelRepository.Exists(x => x.Id == id && x.ManufacturerId == command.ManufacturerId, cancellationToken))
            .WithMessage("modelNotFound");
        RuleFor(x => x.Year).InclusiveBetween(MinYear, DateTime.UtcNow.Year + 1);
        RuleFor(x => x.TrimLevel).MaximumLength(64);
        RuleFor(x => x.FuelType).IsInEnum();
        RuleFor(x => x.BodyType).NotNull().IsInEnum();
        RuleFor(x => x.CylinderCount).InclusiveBetween(1, MaxCylinders);
        RuleFor(x => x.EngineDisplacement).NotNull().InclusiveBetween(MinEngineDisplacement, MaxEngineDisplacement);

        RuleFor(x => x.Mileage).InclusiveBetween(0, MaxMileage);
        RuleFor(x => x.TransmissionType).IsInEnum();
        RuleFor(x => x.DriveTrain).IsInEnum();
        RuleFor(x => x.DoorsCount).InclusiveBetween(MinDoors, MaxDoors);
        RuleFor(x => x.HasAirbags).InclusiveBetween(0, MaxAirbags);
        RuleFor(x => x.ExteriorColor).IsInEnum();
        RuleFor(x => x.InteriorColor).IsInEnum();
        RuleFor(x => x.InteriorMaterial).IsInEnum();

        RuleFor(x => x.Description).MaximumLength(4000);

        // მდებარეობა
        RuleFor(x => x.LocationId)
            .GreaterThan(0)
            .MustAsync((id, cancellationToken) => locationRepository.Exists(x => x.Id == id, cancellationToken))
            .WithMessage("locationNotFound");

        // ფოტო/ვიდეო
        RuleFor(x => x.Images)
            .NotEmpty()
            .Must(images => images.Count <= MaxImages)
            .WithMessage($"Maximum {MaxImages} images are allowed.");
        RuleForEach(x => x.Images)
            .Must(IsValidImage)
            .WithMessage("invalidImage");
        RuleFor(x => x.YoutubeVideoUrl)
            .MaximumLength(256)
            .Matches(YoutubeUrlRegex)
            .When(x => !string.IsNullOrWhiteSpace(x.YoutubeVideoUrl));

        // ფასი
        RuleFor(x => x.Price)
            .GreaterThan(0)
            .When(x => x.IsPriceNegotiable != true);
        RuleFor(x => x.Price)
            .GreaterThanOrEqualTo(0)
            .LessThanOrEqualTo(MaxPrice);
        RuleFor(x => x.CurrencyId)
            .GreaterThan(0)
            .MustAsync((id, cancellationToken) => currencyRepository.Exists(x => x.Id == id, cancellationToken))
            .WithMessage("currencyNotFound");

        // კონტაქტი
        RuleFor(x => x.MobilePhone).NotEmpty().Matches(MobilePhoneRegex);
    }

    // Expected format: "filename=1.png;data:image/png;base64,iVBORw0KGgo..."
    internal static bool IsValidImage(string image)
    {
        if (string.IsNullOrWhiteSpace(image))
            return false;

        string[] parts = image.Split(',', 2);
        if (parts.Length != 2 || string.IsNullOrEmpty(parts[1]))
            return false;

        string[] headers = parts[0].Split(';');
        string? mimeType = headers.FirstOrDefault(header => header.StartsWith("data:"))?["data:".Length..];
        if (mimeType is null || !AllowedImageMimeTypes.Contains(mimeType) || !headers.Contains("base64"))
            return false;

        int maxBase64Length = (MaxImageSizeBytes + 2) / 3 * 4;
        return parts[1].Length <= maxBase64Length;
    }
}
