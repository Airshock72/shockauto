using Scalar.AspNetCore;
using ShockAuto.Api;
using ShockAuto.Api.Middleware;
using ShockAuto.Application;
using ShockAuto.Jobs;
using ShockAuto.Persistence;
using ShockAuto.Services;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddApplication();
builder.Services.AddPersistence(builder.Configuration);
builder.Services.AddServices(builder.Configuration);
builder.Services.AddJobs(builder.Configuration);
builder.Services.AddPresentation(builder.Configuration);

var app = builder.Build();
if (!app.Environment.IsProduction())
{
    app.UseCors("AllowFrontend");
    app.MapOpenApi();
    app.MapScalarApiReference("/swagger");
}

app.UseMiddleware<UnhandledException>();

app.UseRateLimiter();
app.UseAuthentication();
app.UseAuthorization();

app.MapControllers();
app.MapJobs();
app.Run();