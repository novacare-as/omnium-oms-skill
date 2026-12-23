# OmniumInventoryCountItemUpdate

The counted quantity of one SKU. A SKU that is not in the count yet is added with the current inventory of the
warehouse as its original quantity.

**Fields:**

- `skuId`: string, required — SKU ID of the product variant. Required.
- `countedQuantity`: number (decimal), nullable — Quantity counted for the SKU. Left out, the line is added to the count without a counted quantity.
- `countedAt`: string (date-time), nullable — Date and time the SKU was counted, for a quantity that is sent later than it was counted. The line is then measured against the inventory from that time. Left out, or a time that has not come yet, the line is counted when the request is received.

**Used directly by endpoints in:**

- [Products | Inventory Counts](../endpoints/products/inventory-counts.md)
