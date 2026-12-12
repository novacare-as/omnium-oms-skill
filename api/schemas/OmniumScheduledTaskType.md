# OmniumScheduledTaskType

A scheduled task a tenant can add to its scheduled task settings.

**Fields:**

- `implementationType`: string, nullable — The value for implementationType in the scheduled task settings.
- `group`: string, nullable — The group the backoffice shows the task in.
- `minIntervalMinutes`: integer (int32), nullable — The shortest interval in minutes the schedule of the task may have.
- `defaultSchedule`: string, nullable — The cron schedule (UTC) the task runs on for a tenant that does not list it. Left out when the task runs only when listed.
- `isHidden`: boolean — True when the backoffice does not offer the task, so it is added by editing the settings JSON.
