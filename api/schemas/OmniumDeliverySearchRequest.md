# OmniumDeliverySearchRequest

Search model for deliveries

**Fields:**

- `createdFrom`: string (date-time), nullable — Minimum creation date to filter the search results.
- `createdTo`: string (date-time), nullable — Maximum creation date to filter the search results.
- `estimatedTimeOfArrivalFrom`: string (date-time), nullable — Minimum expected delivery date to filter the search results.
- `estimatedTimeOfArrivalTo`: string (date-time), nullable — Maximum expected delivery date to filter the search results.
- `customerName`: string, nullable, **deprecated** — Customer name to search for.
- `email`: string, nullable, **deprecated** — Email address to search for.
- `purchaseOrderNumber`: string, nullable, **deprecated** — Purchase order number to search for.
- `selectedDeliveries`: List<string>, nullable — Selected delivery ID to filter the search results.
- `selectedStatuses`: List<string>, nullable — Selected statuses to filter the search results.
- `page`: integer (int32) — Page number of the search results.
- `take`: integer (int32) — Number of records to retrieve per page.
- `selectedStores`: List<string>, nullable — Selected store names to filter the search results.
- `sortOrder`: string, nullable — Sort order of the search results.
- `searchText`: string, nullable — Text to search for.
- `orderType`: string, nullable — Purchase order type (InternalTransfer or PurchaseOrder)
- `tags`: List<string>, nullable — Filter by tags
- `excludedTags`: List<string>, nullable — Filter by excluding tags
- `supplierIds`: List<string>, nullable — Filter by supplier IDs
- `sscc`: string, nullable — Filter by the SSCC of a unit delivery. The 18 digits are matched: a leading 00 (the GS1 application identifier), spaces and brackets in the value are ignored
- `parentDeliveryId`: string, nullable — Filter by the ID of the delivery a unit stands on or belongs to
- `rootDeliveryId`: string, nullable — Filter by the ID of the top delivery of a despatch advice; returns the deliveries of that despatch advice
- `includeUnits`: boolean — Include the units of despatch advices (the pallets and cartons under a top delivery). False by default, so the result has the same deliveries as before despatch advices existed. A search with sscc, parentDeliveryId or rootDeliveryId returns units without it

**Used directly by endpoints in:**

- [Purchase Orders | Deliveries](../endpoints/purchase-orders/deliveries.md)
