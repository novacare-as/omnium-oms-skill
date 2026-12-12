# OmniumAllocationReallocationSettings

Settings for reallocation of order lines that a warehouse rejected.

**Fields:**

- `maxAttempts`: integer (int32), nullable — The maximum number of reallocation attempts. Defaults to 3. Not in use: allocation does not read this value.
- `excludePreviouslyTriedWarehouses`: boolean, nullable — Leaves out the warehouses that already cancelled a line, as listed in the line property `CancelledByStores`. Defaults to true.
