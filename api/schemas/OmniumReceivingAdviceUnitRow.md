# OmniumReceivingAdviceUnitRow

One content row of a unit: an item of an order line, advised against received.

**Fields:**

- `purchaseOrderId`: string, nullable — ID of the purchase order of the row.
- `lineItemId`: string, nullable — ID of the order line on the top delivery the row belongs to.
- `lineNumber`: string, nullable — The buyer's line number of that order line.
- `skuId`: string, nullable — SKU ID of the item.
- `gtin`: string, nullable — The barcode of the item, as the sender stated it.
- `advisedQuantity`: number (decimal) — The quantity the despatch advice states for this unit. 0 for a row the store counted that was not advised in it.
- `receivedQuantity`: number (decimal), nullable — The quantity received from this unit. Empty while the unit is not handled; 0 for a unit marked Missing, Damaged or Refused.
- `difference`: number (decimal), nullable — Received minus advised. Empty while the unit is not handled.
- `shortQuantity`: number (decimal), nullable — What did not arrive: advised minus received, for a received unit or a unit marked Missing. Empty while the unit is not handled.
- `oversuppliedQuantity`: number (decimal), nullable — What arrived above the advised quantity: received minus advised. Empty while the unit is not handled.
- `rejectedQuantity`: number (decimal), nullable — What arrived and was not accepted: the advised quantity of a unit marked Damaged or Refused. Empty while the unit is not handled.
- `receptionDeviationReasonCode`: string, nullable — The reason code the store gave when the received quantity differs from the advised, as it was stored. A unit marked Missing, Damaged or Refused has its reason in Omnium.Public.Deliveries.Models.OmniumReceivingAdviceUnit.ReceptionDeviation.
- `batchNumber`: string, nullable — The batch number, as advised.
- `bestBeforeDate`: string (date-time), nullable — The best before date, as advised.
- `expiryDate`: string (date-time), nullable — The expiry date, as advised.
- `serialNumbers`: List<string>, nullable — The serial numbers, as advised.
