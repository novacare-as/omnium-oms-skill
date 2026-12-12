# OmniumOrderAutomationSettings

Settings for the order automation scheduled task, which moves orders to a new status when a condition is met.

**Fields:**

- `orderAutomations`: List<[`OmniumOrderStatusAutomation`](OmniumOrderStatusAutomation.md)>, nullable — The automation rules. The scheduled task does nothing when the list is empty.
- `backInStockBatchSize`: integer (int32) — Not in use.
- `maxOrdersToProcessPerRun`: integer (int32) — Not in use.
- `inventoryChangeThreshold`: integer (int32) — Not in use.
