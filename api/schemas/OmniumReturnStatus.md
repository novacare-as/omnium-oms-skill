# OmniumReturnStatus

A status of a return, with the workflow steps that run for the status.

**Fields:**

- `name`: string, nullable — The name of the status, stored on the return.
- `displayName`: string, nullable — The name shown for the status in Omnium.
- `order`: integer (int32) — The sort order of the status. The next status of a return is the status with the next higher value.
- `condition`: string, nullable — A shipment delivery type, such as Delivery or PickUp. A new return only gets this status by default when the shipment option of the return, or else of the order, has this delivery type. Empty matches all delivery types.
- `isReturnedStatus`: boolean — Marks the status in which the return is complete. Omnium then no longer treats the return as open, so for example a claim stops syncing its products to it.
- `isCancelledStatus`: boolean — Marks the status as cancelled. A new return never gets it by default, the status chain on the return leaves it out, and Omnium no longer treats the return as open.
- `isDefaultStatus`: boolean — A new return that is created without a status gets this status. Without a default, it gets the first status by `Order` that has an `Order` other than 0.
- `workflowSteps`: List<[`OmniumOrderWorkflowStep`](OmniumOrderWorkflowStep.md)>, nullable — The workflow steps that run when a return gets this status.
- `translateKey`: string, nullable — The translation key for the status text.
- `properties`: List<[`OmniumPropertyItem`](OmniumPropertyItem.md)>, nullable — Custom properties of the status. The UpdateProjectStatus return workflow step reads `ProjectWorkflowStep` here: the name of the workflow step that the linked claim moves to.
