# OmniumAnalyticsOrderLineGroupedOmniumSearchResult

Generic class for receiving search results with facets

**Fields:**

- `totalHits`: integer (int64) — Total number of hits
- `result`: List<[`OmniumAnalyticsOrderLineGrouped`](OmniumAnalyticsOrderLineGrouped.md)>, nullable — Search results
- `scrollId`: string, nullable — The Scroll ID is used when fetching large amounts of data. Whenever the search results yields a ContinuationToken, the Scroll endpoints should be used to continue fetching documents
- `isValid`: boolean — Deprecated
- `facets`: List<[`OmniumFacetViewModel`](OmniumFacetViewModel.md)>, nullable — Search result facets
