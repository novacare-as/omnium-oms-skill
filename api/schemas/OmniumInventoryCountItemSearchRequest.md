# OmniumInventoryCountItemSearchRequest

Contains all parameters for searching the lines of one inventory count

**Fields:**

- `take`: integer (int32) — Number of items to take (page size), at most 1000. Left out, a page holds 100 items.
- `page`: integer (int32) — Page number (starts from 1)
- `searchText`: string, nullable — Free text matched against the SKU ID, the EAN and the product name
- `sortOrder`: string, nullable — Sort order: SkuAscending, SkuDescending, ModifiedAscending, ModifiedDescending, CountedAscending, CountedDescending, DeviationAscending, DeviationDescending, IsCountedAscending, IsCountedDescending, InventoryAscending or InventoryDescending.

**Used directly by endpoints in:**

- [Products | Inventory Counts](../endpoints/products/inventory-counts.md)
