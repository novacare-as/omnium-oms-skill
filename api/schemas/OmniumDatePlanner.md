# OmniumDatePlanner

A date planner: a list of planned dates and date ranges.

**Fields:**

- `id`: string, nullable — The ID of the date planner.
- `datePlannerItems`: List<[`OmniumDatePlannerItem`](OmniumDatePlannerItem.md)>, nullable — The dates and date ranges in the date planner.
- `created`: string (date-time) — When the date planner was created (UTC).
- `modified`: string (date-time) — When the date planner was last modified.

**Used directly by endpoints in:**

- [Date Planners](../endpoints/date-planners.md)
