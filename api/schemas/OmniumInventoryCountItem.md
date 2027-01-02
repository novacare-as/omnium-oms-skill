# OmniumInventoryCountItem

One line of an inventory count: the counted quantity of one SKU in the counted warehouse

**Fields:**

- `inventoryCountId`: string, nullable — ID of the inventory count the line belongs to
- `skuId`: string, nullable — SKU ID of the counted product variant
- `ean`: string, nullable — EAN of the counted product variant
- `productId`: string, nullable — ID of the product the variant belongs to
- `productName`: string, nullable — Name of the product
- `supplierSkuId`: string, nullable — Supplier SKU ID of the product variant
- `warehouseCode`: string, nullable — Code of the warehouse that is counted
- `location`: string, nullable — Location of the product in the warehouse
- `mainImageUrl`: string, nullable — Main image URL of the product
- `countedQuantity`: number (decimal) — Quantity counted for the SKU
- `originalQuantity`: number (decimal) — Inventory of the SKU in the warehouse at Omnium.Public.InventoryCounts.Models.OmniumInventoryCountItem.OriginalQuantitySetAt: when the line was added to the count, and read again when the line got its first count
- `originalQuantitySetAt`: string (date-time), nullable — Date and time the original quantity was read from the inventory. Null on a line from before the time was kept.
- `countedAt`: string (date-time), nullable — Date and time the counted quantity of the line last changed. Null on a line that is not counted.
- `movementBeforeCount`: number (decimal), nullable — The inventory movements of the SKU from the original quantity until the line was counted. A count measured against its original quantities expects to find the original quantity with these movements. Null when there were none.
- `appliedChange`: number (decimal), nullable — What completing the count has added to the inventory for the line. Null on a line that did not change it.
- `reservedQuantity`: number (decimal), nullable — Reserved inventory of the SKU in the warehouse when the line was added to the count
- `currentQuantity`: number (decimal), nullable — Inventory of the SKU in the warehouse now. Only set on lines returned by the item search.
- `deviation`: number (decimal) — Counted quantity minus the original quantity
- `isCounted`: boolean — True when a counted quantity has been registered on the line
- `isApplied`: boolean — True when the line has been applied to the inventory
- `appliedDate`: string (date-time), nullable — Date and time the line was applied to the inventory. Null until the count is completed.
- `counts`: List<[`OmniumInventoryCountItemCount`](OmniumInventoryCountItemCount.md)>, nullable — One entry per count session that counted the SKU, and one without a session for the quantity counted outside a session. Null when nobody counted the SKU in a session.
- `created`: string (date-time) — Creation date and time of the line
- `modified`: string (date-time) — Last modified date and time of the line
