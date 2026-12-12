# OmniumInventoryCountItemUpdate

The counted quantity of one SKU. A SKU that is not in the count yet is added with the current inventory of the
warehouse as its original quantity.

**Fields:**

- `skuId`: string, required — SKU ID of the product variant. Required.
- `countedQuantity`: number (decimal), nullable — Quantity counted for the SKU. Left out, the line is added to the count without a counted quantity.

**Used directly by endpoints in:**

- [Products | Inventory Counts](../endpoints/products/inventory-counts.md)
