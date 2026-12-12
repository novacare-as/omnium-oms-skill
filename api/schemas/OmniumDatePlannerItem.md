# OmniumDatePlannerItem

A date or a date range in a date planner.

**Fields:**

- `name`: string, nullable — The name of the item.
- `date`: string (date-time) — The date of the item, or the start date when the item is a range.
- `dateTo`: string (date-time), nullable — The end date when the item is a range.
- `isRange`: boolean — When true, the item is a range from Date to DateTo.
- `isTimeSpanEnabled`: boolean — When true, the item has a time span from TimeFrom to TimeTo.
- `timeFrom`: string, nullable — The start time of the time span.
- `timeTo`: string, nullable — The end time of the time span.
- `description`: string, nullable — The description of the item.
