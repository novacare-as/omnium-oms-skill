# OmniumInvoiceOmniumInvoiceTotalsOmniumSearchResultWithTotals

Generic class for receiving search results with facets and totals

**Fields:**

- `totalHits`: integer (int64) — Total number of hits
- `result`: List<[`OmniumInvoice`](OmniumInvoice.md)>, nullable — Search results
- `scrollId`: string, nullable — The Scroll ID is used when fetching large amounts of data. Whenever the search results yields a ContinuationToken, the Scroll endpoints should be used to continue fetching documents
- `isValid`: boolean — Deprecated
- `facets`: List<[`OmniumFacetViewModel`](OmniumFacetViewModel.md)>, nullable — Search result facets
- `totals`: [`OmniumInvoiceTotals`](OmniumInvoiceTotals.md)

**Used directly by endpoints in:**

- [Invoices](../endpoints/invoices.md)
