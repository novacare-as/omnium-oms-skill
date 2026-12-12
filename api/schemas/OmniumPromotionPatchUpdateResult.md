# OmniumPromotionPatchUpdateResult

The result of a patch update of promotions.

**Fields:**

- `isModified`: boolean — When true, the update changed at least one promotion.
- `totalCount`: integer (int32) — The number of promotions that Omnium processed.
- `updatedCount`: integer (int32) — The number of promotions that the update changed.
- `unchangedCount`: integer (int32) — The number of promotions that the update did not change.
- `notFoundCount`: integer (int32) — The number of promotions that Omnium did not find.
- `errorCount`: integer (int32) — The number of errors.
- `errorMessage`: string, nullable — The error messages, when errors occurred.

**Used directly by endpoints in:**

- [Promotions](../endpoints/promotions.md)
