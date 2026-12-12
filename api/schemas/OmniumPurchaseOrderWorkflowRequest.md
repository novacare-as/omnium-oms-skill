# OmniumPurchaseOrderWorkflowRequest

Purchase order workflow execution request

**Fields:**

- `status`: string, nullable — The new status of the purchase order. Required.
- `expectedDeliveryDate`: string (date-time), nullable — The expected delivery date. When set, Omnium sets it as the requested delivery date of the purchase order and as the estimated time of arrival of its deliveries.

**Used directly by endpoints in:**

- [Purchase Orders | Workflows](../endpoints/purchase-orders/workflows.md)
