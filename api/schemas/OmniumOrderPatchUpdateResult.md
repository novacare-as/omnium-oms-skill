# OmniumOrderPatchUpdateResult

The result of a patch update of orders.

**Fields:**

- `totalCount`: integer (int32) — The number of orders that Omnium processed.
- `updatedCount`: integer (int32) — The number of orders that the update changed.
- `unchangedCount`: integer (int32) — The number of orders that the update did not change.
- `notFoundCount`: integer (int32) — The number of orders that Omnium did not find.
- `errorCount`: integer (int32) — The number of errors.
- `errorMessage`: string, nullable — The error messages, when errors occurred.
- `isModified`: boolean — When true, the update changed at least one order.

**Used directly by endpoints in:**

- [Orders | Returns](../endpoints/orders/returns.md)
- [Orders | Update](../endpoints/orders/update.md)
