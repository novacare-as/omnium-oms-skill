# OmniumDeliveryUnitLineReception

The counted quantity of one order line in a unit.

**Fields:**

- `purchaseOrderId`: string, nullable — ID of the purchase order of the line. Optional when the line item ID is unique on the top delivery.
- `lineItemId`: string, nullable — ID of the purchase order line on the top delivery.
- `receivedQuantity`: number (decimal) — The counted quantity.
- `receptionDeviationReasonCode`: string, nullable — Why the counted quantity differs from the advised. It is stored on the content row as it is sent.
