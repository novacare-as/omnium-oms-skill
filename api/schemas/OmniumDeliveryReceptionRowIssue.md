# OmniumDeliveryReceptionRowIssue

A content row of a unit that could not be booked as it is.

**Fields:**

- `purchaseOrderId`: string, nullable — ID of the purchase order of the row.
- `lineItemId`: string, nullable — ID of the purchase order line of the row.
- `skuId`: string, nullable — SKU ID of the item.
- `quantity`: number (decimal) — The quantity the row would book.
- `openQuantity`: number (decimal), nullable — What is still open on the order line, counting the units before this one in the call. Empty when the order line is gone.
