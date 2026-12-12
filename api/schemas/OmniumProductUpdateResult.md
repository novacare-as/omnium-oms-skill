# OmniumProductUpdateResult

The result of an update of products.

**Fields:**

- `totalCount`: integer (int32) — The number of products that Omnium processed.
- `updatedCount`: integer (int32) — The number of products that the update changed.
- `unchangedCount`: integer (int32) — The number of products that the update did not change.
- `notFoundCount`: integer (int32) — The number of products that Omnium did not find.
- `notFoundIds`: List<string>, nullable — The IDs of the products that Omnium did not find.
- `errorCount`: integer (int32) — The number of errors.
- `errorMessage`: string, nullable — The error messages, when errors occurred.
- `errorIds`: List<string>, nullable — The IDs of the products that failed.
- `isModified`: boolean — When true, the update changed at least one product.

**Used directly by endpoints in:**

- [Products | Categories](../endpoints/products/categories.md)
- [Products | Update](../endpoints/products/update.md)
- [Products | Variants](../endpoints/products/variants.md)
