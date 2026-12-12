# OmniumAllocationSettings

Global allocation settings. Lives on TenantSettings, so it is edited and versioned through the
existing tenant-settings partial save. Members that only make sense once for the tenant (the
profile catalogue, retry policy, performance caps) live here and not on the override class.

**Fields:**

- `isEnabled`: boolean — Master switch. False means the workflow step reports a warning and does nothing.
- `defaultProfileKey`: string, nullable — Profile used when neither the order nor the caller asks for one. Defaults to Balanced.
- `profiles`: List<[`OmniumAllocationProfile`](OmniumAllocationProfile.md)>, nullable — The tenant's profiles. Seeded with the built-ins the first time the settings are read.
- `candidateStoreRoles`: List<string>, nullable — Store roles a warehouse must have to be a candidate. Null means every warehouse.
- `excludedWarehouseIds`: List<string>, nullable — IDs of warehouses that allocation never uses. Matching ignores case. A market or store can replace this list.
- `applyStoreOmniStockRules`: boolean, nullable — Apply the store's OmniStock rules (excluded brands, seasons, categories, assortment codes, products).
- `applyProductAssortment`: boolean, nullable — Apply the product's store assortment.
- `incomingAllocation`: string, nullable — What to do with a warehouse code that arrived with the order. See `IncomingAllocationModes`.
- `setShippingMethodFromPlan`: boolean, nullable — Let commit set the shipping method from the plan when the order carries none.
- `setReservedLineFlags`: boolean, nullable — Set the order line's reserved flags on commit, the way the legacy allocation steps do. The inventory counter itself is untouched; the existing reservation steps still own it.
- `ignoreInventory`: boolean, nullable — Places lines without checking stock. For a tenant whose inventory lives somewhere else and whose stores are trusted to sort it out; every decision made this way says so in the trace.
- `useIncomingSupply`: boolean, nullable — Lets a line be served from goods that are on order but not yet at the store, when the customer has asked for a date the delivery beats. Off by default: a tenant that does not buy to order should not pay for the extra availability arithmetic, and a promise against stock nobody holds yet is a decision somebody has to opt into.
- `splitShipmentOrderStatus`: string, nullable — Order status written on the shipments allocation creates, so the workflow for that status runs on them. Empty leaves each shipment on the status it already had.
- `shippingMethodOverride`: string, nullable — Shipping method forced onto the shipments allocation creates, instead of the one the plan chose. Only read when `SetShippingMethodFromPlan` is on.
- `split`: [`OmniumAllocationSplitSettings`](OmniumAllocationSplitSettings.md)
- `distance`: [`OmniumAllocationDistanceSettings`](OmniumAllocationDistanceSettings.md)
- `reallocation`: [`OmniumAllocationReallocationSettings`](OmniumAllocationReallocationSettings.md)
- `unallocatableAction`: string, nullable — See `UnallocatableActions`.
- `performance`: [`OmniumAllocationPerformanceSettings`](OmniumAllocationPerformanceSettings.md)
- `logDecisions`: boolean, nullable — Write an event-log entry for every decisive run. Defaults to true.
- `logSimulations`: boolean, nullable — Write an event-log entry for simulations started from the order view. Defaults to false.
