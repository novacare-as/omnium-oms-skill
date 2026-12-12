# OmniumPurchaseOrderStatus

A status of a purchase order, with the workflow steps that run for the status.

**Fields:**

- `name`: string, nullable — The name of the status, stored on the purchase order.
- `displayName`: string, nullable — The text shown for the status when `TranslateKey` has no translation. Empty shows `Name`.
- `translateKey`: string, nullable — The translation key for the status text.
- `isMainFilter`: boolean — A new purchase order gets the first main status by `Order`. Without a main status, it gets the first status with an `Order` above 0.
- `order`: integer (int32) — The sort order of the status. Statuses above 0 make the status chain of a purchase order, one status for each value, and the next status is the one with the next higher value. 0 keeps the status out of the chain.
- `isCanceledStatus`: boolean — Marks the status as cancelled. The status chain on the purchase order then shows only this status, and Add to purchase order does not offer purchase orders in this status.
- `isConfirmedStatus`: boolean — Marks the status as confirmed to the supplier. Add to purchase order does not offer purchase orders in this status, and the in-store app does not list them as open purchase orders for a reorder suggestion.
- `isCompleted`: boolean — Marks the purchase order as finished. Add to purchase order does not offer purchase orders in this status, and the in-store app does not list them as open purchase orders for a reorder suggestion.
- `isReadOnly`: boolean — The purchase order cannot be edited in Omnium in this status, and Add to purchase order does not offer it.
- `reservesSourceWarehouseInventory`: boolean — Internal transfers in this status reserve inventory in the supplier warehouse that they are sent from.
- `workflowSteps`: List<[`OmniumOrderWorkflowStep`](OmniumOrderWorkflowStep.md)>, nullable — The workflow steps that run when a purchase order gets this status.
- `enabledForTags`: List<string>, nullable — Purchase order tags enabling status
- `disabledForTags`: List<string>, nullable — Purchase order tags disabling status
