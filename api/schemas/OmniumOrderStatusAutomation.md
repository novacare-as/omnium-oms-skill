# OmniumOrderStatusAutomation

A rule of the order automation scheduled task. It moves shipments from one status to another when a condition is met.

**Fields:**

- `status`: string, nullable — The status of the shipments that the rule looks at.
- `newStatus`: string, nullable — The status that the matching shipments get. It must be a status of `OrderType`. The order gets it too when all its shipments have it.
- `runWorkflow`: boolean — Runs the workflow of the new status for each shipment that changes. When off, the orders are saved without running a workflow.
- `orderType`: string, nullable — The order type of the orders that the rule looks at.
- `condition`: string, nullable — The condition that a shipment must meet: FullyReservedFullyPaid, FullyReservedFullyPaidDeliveryDateDue, FullyReservedNotFullyPaid, FullyReservedWithPurchaseOrder, PartiallyReservedFullyPaid, PartiallyReservedNotFullyPaid, PartiallyOrNotReservedFullyPaid, PartiallyOrNotReservedNotFullyPaid, FullyAllocatedToPurchaseOrder, PartiallyAllocatedToPurchaseOrder, BackInStock or PartiallyBackInStock. A rule with another value does nothing.
