# OmniumMergePurchaseOrderRequest

A request to merge a purchase order into another purchase order.

**Fields:**

- `destinationPurchaseOrderId`: string, nullable — The ID of the purchase order to merge into. Omnium deletes the source purchase order after the merge.

**Used directly by endpoints in:**

- [Purchase Orders](../endpoints/purchase-orders.md)
