# OmniumInventoryCountCreateRequest

Request for creating an inventory count

**Fields:**

- `warehouseCode`: string, required — Code of the warehouse to count. Required.
- `name`: string, nullable — Name of the inventory count
- `externalReference`: string, nullable — ID of the count in the system it is imported from. Use it to find the count again on a later import.
- `items`: List<[`OmniumInventoryCountItemUpdate`](OmniumInventoryCountItemUpdate.md)>, nullable — Lines to add to the count. More lines can be added later with the items endpoint.

**Used directly by endpoints in:**

- [Products | Inventory Counts](../endpoints/products/inventory-counts.md)
