# OmniumProductListItemViewModelOmniumSearchResult

Generic class for receiving search results with facets

**Fields:**

- `totalHits`: integer (int64) — Total number of hits
- `result`: List<[`OmniumProductListItemViewModel`](OmniumProductListItemViewModel.md)>, nullable — Search results
- `scrollId`: string, nullable — The Scroll ID is used when fetching large amounts of data. Whenever the search results yields a ContinuationToken, the Scroll endpoints should be used to continue fetching documents
- `isValid`: boolean — Deprecated
- `facets`: List<[`OmniumFacetViewModel`](OmniumFacetViewModel.md)>, nullable — Search result facets

**Used directly by endpoints in:**

- [Obsolete](../endpoints/obsolete.md)
- [Products | Get](../endpoints/products/get.md)
- [Products | Search](../endpoints/products/search.md)
