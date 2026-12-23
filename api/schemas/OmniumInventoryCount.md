# OmniumInventoryCount

A physical inventory count (stocktaking) of one warehouse. The count holds one line per SKU with the counted
quantity. Completing the count applies the deviations to the inventory of the warehouse.

**Fields:**

- `id`: string, nullable — ID of the inventory count
- `name`: string, nullable — Name of the inventory count
- `warehouseCode`: string, nullable — Code of the warehouse that is counted
- `warehouseName`: string, nullable — Name of the warehouse that is counted
- `userId`: string, nullable — ID of the user who created the count
- `userName`: string, nullable — Name of the user who created the count
- `isCompleted`: boolean — True when the counted quantities have been applied to the inventory
- `completedDate`: string (date-time), nullable — Date and time the counted quantities were applied to the inventory. Null until the count is completed.
- `completedUserId`: string, nullable — ID of the user who completed the count
- `completedUserName`: string, nullable — Name of the user who completed the count
- `externalReference`: string, nullable — ID of the count in the system it was imported from, such as a POS stocktaking. Null for a count made in Omnium.
- `isMeasuredAgainstOriginalQuantity`: boolean — True when completing the count adds the difference of each counted line to the inventory, measured against the inventory from when the line was counted. False on a count that sets the inventory of every line to its counted quantity.
- `comments`: List<[`OmniumComment`](OmniumComment.md)>, nullable — Comments on the inventory count
- `countSessions`: List<[`OmniumInventoryCountSession`](OmniumInventoryCountSession.md)>, nullable — The count sessions started on the count, one per employee counting a part of it. Null when nobody started a session.
- `created`: string (date-time) — Creation date and time of the inventory count
- `modified`: string (date-time) — Last modified date and time of the inventory count

**Used directly by endpoints in:**

- [Products | Inventory Counts](../endpoints/products/inventory-counts.md)
