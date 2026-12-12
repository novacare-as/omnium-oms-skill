# OmniumPriceListItemPatchUpdateResult

The result of a patch update of price list items.

**Fields:**

- `totalCount`: integer (int32) — The number of price list items that Omnium processed.
- `updatedCount`: integer (int32) — The number of price list items that the update changed.
- `createdCount`: integer (int32) — The number of price list items that Omnium created.
- `unchangedCount`: integer (int32) — The number of price list items that the update did not change.
- `notFoundCount`: integer (int32) — The number of price list items that Omnium did not find.
- `notFoundIds`: List<string>, nullable — The IDs of the price list items that Omnium did not find.
- `errorCount`: integer (int32) — The number of errors.
- `errorMessage`: string, nullable — The error messages, when errors occurred.
- `isModified`: boolean — When true, the update changed at least one price list item.

**Used directly by endpoints in:**

- [Products | Price List Items](../endpoints/products/price-list-items.md)
