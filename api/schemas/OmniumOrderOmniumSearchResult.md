# OmniumOrderOmniumSearchResult

Generic class for receiving search results with facets

**Fields:**

- `totalHits`: integer (int64) — Total number of hits
- `result`: List<[`OmniumOrder`](OmniumOrder.md)>, nullable — Search results
- `scrollId`: string, nullable — The Scroll ID is used when fetching large amounts of data. Whenever the search results yields a ContinuationToken, the Scroll endpoints should be used to continue fetching documents
- `isValid`: boolean — Deprecated
- `facets`: List<[`OmniumFacetViewModel`](OmniumFacetViewModel.md)>, nullable — Search result facets

**Used directly by endpoints in:**

- [Orders | Click and Collect](../endpoints/orders/click-and-collect.md)
- [Orders | Get](../endpoints/orders/get.md)
- [Orders | Search](../endpoints/orders/search.md)
- [Purchase Orders](../endpoints/purchase-orders.md)
