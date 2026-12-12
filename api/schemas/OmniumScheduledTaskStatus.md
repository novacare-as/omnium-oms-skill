# OmniumScheduledTaskStatus

The status of one scheduled task of the tenant. All times are UTC.

**Fields:**

- `implementationType`: string, nullable — Name of the scheduled task, e.g. "ProductInventoryStatusScheduledTask". This is the ImplementationType of the task in the ScheduledTasks tenant settings.
- `schedule`: string, nullable — The cron schedule (crontab format, UTC) the task runs on. Null when the task has no schedule.
- `isEnabled`: boolean — True when the settings let the task run: it has an entry in the ScheduledTasks tenant settings that is not disabled, or it runs on its default schedule. False when the entry is disabled.
- `lastSuccessfulRun`: string (date-time), nullable — When the last successful run of the task started (UTC). Null when no successful run is recorded. Only successful runs are recorded, so a task that fails on each attempt keeps an old value here.
- `nextRun`: string (date-time), nullable — The next time the schedule starts a run (UTC). Null when the task is not enabled, or has no valid cron schedule. The scheduler can start the run up to two minutes after this time.

**Used directly by endpoints in:**

- [Settings](../endpoints/settings.md)
