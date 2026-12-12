# OmniumCasePriority

A priority that a case can have.

**Fields:**

- `name`: string, nullable — The name of the priority, stored on the case.
- `severity`: integer (int32) — A number for how urgent the priority is. The case list sorts on it when it sorts by priority, so the tenant decides whether a high or a low number is the most urgent.
