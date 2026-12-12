# OmniumInventoryCountSearchRequest

Contains all parameters for searching inventory counts

**Fields:**

- `take`: integer (int32) — Number of items to take (page size), at most 1000. Left out, a page holds 100 items.
- `page`: integer (int32) — Page number (starts from 1)
- `warehouseCodes`: List<string>, nullable — Only counts of these warehouses
- `createdFrom`: string (date-time), nullable — Only counts created at or after this date
- `createdTo`: string (date-time), nullable — Only counts created at or before this date
- `sortOrder`: string, nullable — Sort order: IdAscending, IdDescending, CreatedAscending, CreatedDescending, UserAscending or UserDescending. Left out, the newest count comes first.

**Used directly by endpoints in:**

- [Products | Inventory Counts](../endpoints/products/inventory-counts.md)
