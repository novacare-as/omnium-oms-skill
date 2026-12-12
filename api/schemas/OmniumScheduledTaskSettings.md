# OmniumScheduledTaskSettings

The settings of a scheduled task.

**Fields:**

- `schedule`: string, nullable — Scheduling of job (crontab format)
- `implementationType`: string, nullable — Scheduled task implementation class
- `isDisabled`: boolean — True if scheduled task is temporary disabled
- `properties`: List<[`OmniumPropertyItem`](OmniumPropertyItem.md)>, nullable — Custom properties
