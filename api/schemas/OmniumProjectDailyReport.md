# OmniumProjectDailyReport

Daily project summary

**Fields:**

- `storeName`: string, nullable — The name of the store.
- `storeId`: string, nullable — The ID of the store.
- `date`: string (date-time) — The date of the report.
- `unclarifiedProjects`: integer (int32) — The number of projects that are not completed or cancelled.
- `newProjects`: integer (int32) — The number of new projects.
- `completedProjects`: integer (int32) — The number of completed projects.
- `cancelledProjects`: integer (int32) — The number of cancelled projects.
- `projectTypeName`: string, nullable — The name of the project type.
- `timeToComplete`: string — The time from when a project is created until it is finished.
- `timeToRespond`: string — The time from when a project is created until the first workflow step is completed.

**Used directly by endpoints in:**

- [Projects | Reports](../endpoints/projects/reports.md)
