# OmniumAllocationTraceEntry

One step in the engine's reasoning.

**Fields:**

- `stage`: string, nullable — The engine stage: Candidates, LineRules, Segmentation, ShipmentRules or Scoring
- `kind`: string, nullable — Info, WarehouseExcluded, WarehouseRestricted, WarehousePreferred, PlanRejected, Repaired or Scored
- `message`: string, nullable — Why, as a stable key such as InsufficientStock
- `ruleId`: string, nullable — The rule responsible, when a rule was
- `warehouseId`: string, nullable — The warehouse code the step is about, when it is about one
- `lineId`: string, nullable — The order line ID the step is about, when it is about one
- `planId`: string, nullable — The plan ID the step is about, when it is about one
