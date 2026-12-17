# OmniumDeliveryUnitLine

One content row of a unit delivery (a pallet or a carton). It points at the purchase order line on the top delivery.

**Fields:**

- `purchaseOrderId`: string, nullable — ID of the purchase order of the line on the top delivery.
- `lineItemId`: string, nullable — ID of the purchase order line on the top delivery that this content belongs to.
- `skuId`: string, nullable — SKU ID of the item.
- `gtin`: string, nullable — The barcode of the item as the sender stated it.
- `quantity`: number (decimal) — The advised quantity in this unit.
- `receivedQuantity`: number (decimal), nullable — The quantity received from this unit. Empty until the unit is received.
- `receptionDeviationReasonCode`: string, nullable — A code from the tenant's deviation reasons, when the received quantity differs from the advised.
- `batchNumber`: string, nullable — Batch or lot number, as advised.
- `bestBeforeDate`: string (date-time), nullable — Best before date, as advised.
- `expiryDate`: string (date-time), nullable — Expiry date, as advised.
- `serialNumbers`: List<string>, nullable — Serial numbers, as advised.
