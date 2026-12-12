# OmniumStoreUpdateResult

The result of an update of stores.

**Fields:**

- `isModified`: boolean — When true, the update changed at least one store.
- `totalCount`: integer (int32) — The number of stores that Omnium processed.
- `updatedCount`: integer (int32) — The number of stores that the update changed.
- `unchangedCount`: integer (int32) — The number of stores that the update did not change.
- `notFoundCount`: integer (int32) — The number of stores that Omnium did not find.
- `notFoundIds`: List<string>, nullable — IDs of the stores that were not found, or that the API user has no access to. Only set by PatchMany.
- `errorCount`: integer (int32) — The number of errors.
- `errorMessage`: string, nullable — The error messages, when errors occurred.

**Used directly by endpoints in:**

- [Stores](../endpoints/stores.md)
