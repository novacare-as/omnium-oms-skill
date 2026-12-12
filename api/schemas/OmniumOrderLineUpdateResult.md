# OmniumOrderLineUpdateResult

The result of an update of order lines.

**Fields:**

- `totalCount`: integer (int32) — The number of order lines that Omnium processed.
- `updatedCount`: integer (int32) — The number of order lines that the update changed.
- `unchangedCount`: integer (int32) — The number of order lines that the update did not change.
- `notFoundCount`: integer (int32) — The number of order lines that Omnium did not find.
- `errorCount`: integer (int32) — The number of errors.
- `errorMessage`: string, nullable — The error messages, when errors occurred.
- `isModified`: boolean — When true, the update changed at least one order line.

**Used directly by endpoints in:**

- [Orders | Order Lines](../endpoints/orders/order-lines.md)
