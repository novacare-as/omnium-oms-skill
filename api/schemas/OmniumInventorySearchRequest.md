# OmniumInventorySearchRequest

Contains all parameters for doing an inventory search. At least one parameter must be set

**Fields:**

- `lastModified`: string (date-time), nullable — Set LastModified to a specific DateTime to get items only modified after that time
- `marketId`: string, nullable — Filter inventory on market ID
- `marketGroupId`: string, nullable — Filter inventory on market group ID
- `productCodes`: List<string>, nullable — Filter inventory on product codes (SKU / Product ID)
- `warehouseCodes`: List<string>, nullable — Filter inventory on warehouse codes. Will be ignored if IsWebWarehouse is true
- `isWebWarehouse`: boolean — If true, search will return inventory for all warehouses with IsWebWarehouse set to true. WarehouseCodes list is ignored
- `isInStock`: boolean, nullable — If true, only inventory items with positive values are returned
- `isBatchesExcluded`: boolean, nullable — Indicates whether inventory batches should be excluded in the response. This is applicable only if the FIFO principle is activated.
- `isScrollDisabled`: boolean, nullable — If true, the search does not open a scroll when more than 2000 items match. The response then contains the first 2000 items and TotalHits, but no ScrollId. Use this when you do not read the remaining items with the Scroll endpoint, so that Omnium does not keep a scroll open for you. Not sure? Set this to true. If TotalHits is more than the number of items you received, the search matched more items than the response holds. Read more about scrolling: https://docs.omnium.no/docs/Integrations/scrolling

**Used directly by endpoints in:**

- [Products | Inventory](../endpoints/products/inventory.md)
