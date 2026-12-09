using Hangfire;
using Hangfire.SqlServer;
using Microsoft.AspNetCore.Builder;
using Microsoft.AspNetCore.Routing;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Logging;
using Microsoft.Extensions.Options;
using ShockAuto.Application.Interfaces.Services;
using ShockAuto.Jobs.Dashboard;
using ShockAuto.Jobs.Options;

namespace ShockAuto.Jobs;

public static class DependencyInjection
{
    public static IServiceCollection AddJobs(this IServiceCollection services, IConfiguration configuration)
    {
        services.Configure<HangfireOptions>(configuration.GetSection("HangfireOptions"));
        
        services.AddHangfire(config => config
            .SetDataCompatibilityLevel(CompatibilityLevel.Version_180)
            .UseSimpleAssemblyNameTypeSerializer()
            .UseRecommendedSerializerSettings()
            .UseSqlServerStorage(configuration.GetConnectionString("Database"), new SqlServerStorageOptions
            {
                SchemaName = "Hangfire",
                PrepareSchemaIfNecessary = true
            }));
        services.AddHangfireServer();

        services.AddTransient(typeof(JobDispatcher<>));
        services.AddTransient<IBackgroundJobScheduler, HangfireJobScheduler>();
        return services;
    }

    public static IEndpointRouteBuilder MapJobs(this IEndpointRouteBuilder endpoints)
    {
        IServiceProvider serviceProvider = endpoints.ServiceProvider;
        HangfireOptions options = serviceProvider.GetRequiredService<IOptions<HangfireOptions>>().Value;

        if (string.IsNullOrWhiteSpace(options.Username) || string.IsNullOrWhiteSpace(options.Password))
        {
            serviceProvider.GetRequiredService<ILoggerFactory>().CreateLogger(nameof(DependencyInjection))
                .LogWarning("Hangfire dashboard is disabled: HangfireOptions:Username or HangfireOptions:Password is not set");
        }
        else
        {
            endpoints.MapHangfireDashboard("/hangfire", new DashboardOptions
                {
                    DashboardTitle = "ShockAuto Jobs",
                    Authorization = [new BasicAuthDashboardFilter(options.Username, options.Password)]
                })
                .DisableRateLimiting();
        }

        RecurringJobs.Register(serviceProvider.GetRequiredService<IRecurringJobManager>(), serviceProvider.GetRequiredService<JobStorage>());
        return endpoints;
    }
}
