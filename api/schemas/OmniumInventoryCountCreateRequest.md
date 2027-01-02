# OmniumInventoryCountCreateRequest

Request for creating an inventory count

**Fields:**

- `warehouseCode`: string, required — Code of the warehouse to count. Required.
- `name`: string, nullable — Name of the inventory count
- `externalReference`: string, nullable — ID of the count in the system it is imported from. Use it to find the count again on a later import.
- `isMeasuredAgainstOriginalQuantity`: boolean — True to complete the count by adding the difference of each counted line to the inventory, measured against the inventory from when the line was counted, so sales and receptions after the count are kept and lines that are not counted are left. False, the default, sets the inventory of every line to its counted quantity, so a line that is not counted is set to 0. The rule cannot be changed after the count is created.
- `items`: List<[`OmniumInventoryCountItemUpdate`](OmniumInventoryCountItemUpdate.md)>, nullable — Lines to add to the count. More lines can be added later with the items endpoint.

**Used directly by endpoints in:**

- [Products | Inventory Counts](../endpoints/products/inventory-counts.md)
