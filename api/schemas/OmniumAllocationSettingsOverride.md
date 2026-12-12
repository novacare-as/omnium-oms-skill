# OmniumAllocationSettingsOverride

The market and store layers. Everything is nullable: null means inherit from the layer above.

**Fields:**

- `isEnabled`: boolean, nullable — Turns allocation on or off for this market or store. Null uses the value of the layer above.
- `defaultProfileKey`: string, nullable — Profile used when neither the order nor the caller asks for one, for example Balanced, LowestCost, FewestShipments, Closest, HighestDeliveryProbability or Greenest. Empty uses the value of the layer above.
- `candidateStoreRoles`: List<string>, nullable — Store roles a warehouse must have to be a candidate. Null uses the value of the layer above.
- `excludedWarehouseIds`: List<string>, nullable — IDs of warehouses that allocation never uses. Null uses the list of the layer above, and a list here replaces that list.
- `applyStoreOmniStockRules`: boolean, nullable — Apply the store's OmniStock rules (excluded brands, seasons, categories, assortment codes, products). Null uses the value of the layer above.
- `applyProductAssortment`: boolean, nullable — Apply the product's store assortment. Null uses the value of the layer above.
- `incomingAllocation`: string, nullable — What to do with a warehouse code that arrived with the order: Ignore, Prefer, HonourIfFeasible or Honour. Empty uses the value of the layer above.
- `setShippingMethodFromPlan`: boolean, nullable — Let commit write the shipping method the plan chose, on a shipment that has none and on one whose method a rule, the warehouse or the carrier's limits rule out. Null uses the value of the layer above.
- `setReservedLineFlags`: boolean, nullable — Set the order line's reserved flags on commit, the way the legacy allocation steps do. Null uses the value of the layer above.
- `ignoreInventory`: boolean, nullable — Places lines without checking stock. For a tenant whose inventory lives somewhere else and whose stores are trusted to sort it out; every decision made this way says so in the trace.
- `useIncomingSupply`: boolean, nullable — Lets a line be served from goods that are on order but not yet at the store, when the customer has asked for a date the delivery beats. Off by default: a tenant that does not buy to order should not pay for the extra availability arithmetic, and a promise against stock nobody holds yet is a decision somebody has to opt into.
- `splitShipmentOrderStatus`: string, nullable — Order status written on the shipments allocation creates, so the workflow for that status runs on them. Empty leaves each shipment on the status it already had.
- `shippingMethodOverride`: string, nullable — Shipping method forced onto the shipments allocation creates, instead of the one the plan chose. Only read when `SetShippingMethodFromPlan` is on.
- `split`: [`OmniumAllocationSplitSettings`](OmniumAllocationSplitSettings.md)
- `distance`: [`OmniumAllocationDistanceSettings`](OmniumAllocationDistanceSettings.md)
- `unallocatableAction`: string, nullable — What to do with a line that allocation cannot place: LeaveOnCurrentWarehouse or FlagForManualHandling. Not in use: allocation does not read this value.
- `logDecisions`: boolean, nullable — Write an event-log entry for every decisive run. Null uses the value of the layer above.
- `logSimulations`: boolean, nullable — Write an event-log entry for simulations started from the order view. Null uses the value of the layer above.
