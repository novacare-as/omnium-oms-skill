# OmniumTimeEntrySearchRequest

A request to search for time entries.

**Fields:**

- `take`: integer (int32) — The number of time entries to return in one page.
- `page`: integer (int32) — The page to return.
- `ids`: List<string>, nullable — Filter on the IDs of the time entries.
- `projectId`: string, nullable — Filter on the ID of the project.
- `userId`: string, nullable — Filter on the ID of the user.
- `activityId`: string, nullable — Filter on the ID of the activity.
- `activityName`: string, nullable — Filter on the name of the activity.
- `dateFrom`: string (date-time), nullable — Returns time entries with a date on or after this date.
- `dateTo`: string (date-time), nullable — Returns time entries with a date on or before this date.
- `timeCode`: string, nullable — Filter on the time code.
- `timeCodeName`: string, nullable — Filter on the name of the time code.
- `status`: string, nullable — Filter on the status of the time entry, for example Active, Approved or Draft.
- `externalIds`: List<string>, nullable — Filter on external IDs of the time entries.

**Used directly by endpoints in:**

- [Projects | Time entries](../endpoints/projects/time-entries.md)
