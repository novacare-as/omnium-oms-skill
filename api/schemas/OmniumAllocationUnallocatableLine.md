# OmniumAllocationUnallocatableLine

A line no warehouse could serve, and why.

**Fields:**

- `lineId`: string, nullable — The order line ID
- `skuId`: string, nullable — The SKU
- `quantity`: number (decimal) — The quantity of the line
- `reasons`: List<[`OmniumAllocationTraceEntry`](OmniumAllocationTraceEntry.md)>, nullable — The reasons why no warehouse could serve the line
