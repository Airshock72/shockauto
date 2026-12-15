using Hangfire;
using Hangfire.Storage;
using Mediator;
using ShockAuto.Application.Common;
using ShockAuto.Application.Features.JobHandlers.ExpireApplications;
using ShockAuto.Application.Features.JobHandlers.SyncExchangeRates;

namespace ShockAuto.Jobs;

public static class RecurringJobs
{
    // Run jobs on the server's local time (Tbilisi). Hangfire defaults to UTC
    private static readonly RecurringJobOptions JobOptions = new() { TimeZone = TimeZoneInfo.Local };

    public static void Register(IRecurringJobManager manager, JobStorage storage)
    {
        HashSet<string> registeredJobIds = new();

        // NBG publishes the next day's rate on working days after 17:00.
        // Runs every 30 minutes between 17:00 and 19:30 so a late publication or a failed call is caught; saving is idempotent
        registeredJobIds.Add(manager.AddJob<SyncExchangeRatesJobCommand>("*/30 17-19 * * 1-5"));

        // Runs every day at 00:00 and moves Active listings whose DateExpires has passed to Expired
        registeredJobIds.Add(manager.AddJob<ExpireApplicationsJobCommand>("0 0 * * *"));

        // Remove jobs from the database that are no longer in code or were renamed
        using IStorageConnection connection = storage.GetConnection();
        foreach (RecurringJobDto job in connection.GetRecurringJobs())
        {
            if (!registeredJobIds.Contains(job.Id))
                manager.RemoveIfExists(job.Id);
        }
    }

    private static string AddJob<TJob>(this IRecurringJobManager manager, string cronExpression) where TJob : IRequest<Result>, new()
    {
        string jobId = typeof(TJob).Name;
        manager.AddOrUpdate<JobDispatcher<TJob>>(jobId, x => x.Dispatch(CancellationToken.None), cronExpression, JobOptions);
        return jobId;
    }
}
