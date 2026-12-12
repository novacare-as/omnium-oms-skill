# OmniumAllocationSplitSettings

The split policy: whether and how allocation splits an order over several warehouses. The values merge one
by one over the layers, so a null value uses the value of the layer above.

**Fields:**

- `allowSplit`: boolean, nullable — Defaults to true.
- `maxShipments`: integer (int32), nullable — Defaults to 3.
- `allowPartialLines`: boolean, nullable — Allow one line's quantity to be served from several warehouses.
- `allowPartialPlans`: boolean, nullable — Return a plan even when some lines could not be placed.
- `alwaysEvaluateSplits`: boolean, nullable — Generate split plans even when a single-warehouse plan exists, so a profile can rank them.
- `strategy`: string, nullable — Plan generator key. Phase 1 ships Greedy; reserved for wider searches later.
