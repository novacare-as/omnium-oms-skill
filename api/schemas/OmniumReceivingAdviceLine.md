# OmniumReceivingAdviceLine

One order line of the delivery, with what its units advised and received summed, and what was received on the line
itself.

**Fields:**

- `purchaseOrderId`: string, nullable — ID of the purchase order.
- `lineItemId`: string, nullable — ID of the order line.
- `lineNumber`: string, nullable — The buyer's line number on the order.
- `skuId`: string, nullable — SKU ID of the item.
- `gtin`: string, nullable — The barcode of the item.
- `supplierSkuId`: string, nullable — The supplier's item number.
- `origin`: string, nullable — Empty for a line that was ordered; `AddedByDespatchAdvice` for a line the despatch advice added for an item that was not ordered.
- `isNotOrdered`: boolean — True for a line the despatch advice added for an item that was not ordered.
- `quantity`: number (decimal) — The quantity of the order line on this delivery: the ordered quantity, or the part of it the despatch advice sent when it split the line. For a line that was not ordered, the advised quantity it was added with.
- `orderedQuantity`: number (decimal) — The ordered quantity: Omnium.Public.Deliveries.Models.OmniumReceivingAdviceLine.Quantity, or 0 for a line that was not ordered.
- `canceledQuantity`: number (decimal) — The cancelled quantity of the order line.
- `advisedInUnitsQuantity`: number (decimal) — The advised quantity of the line, summed over the content rows of all units. Goods in no unit are not in it.
- `inOpenUnitsQuantity`: number (decimal) — The part of Omnium.Public.Deliveries.Models.OmniumReceivingAdviceLine.AdvisedInUnitsQuantity in units that are not handled yet.
- `inNoUnitQuantity`: number (decimal) — What the line holds outside the units, received per line: the quantity less the cancelled and the advised in units, not below 0.
- `receivedQuantity`: number (decimal) — The received quantity on the order line: from units, and from receptions per line by the store or a connected system.
- `receivedInUnitsQuantity`: number (decimal) — The received quantity summed over the content rows of handled units. Omnium.Public.Deliveries.Models.OmniumReceivingAdviceLine.ReceivedQuantity minus this is what was received per line.
- `openQuantity`: number (decimal) — What is still to receive on the order line, not below 0.
- `overOrderedQuantity`: number (decimal) — What was received above the ordered quantity less the cancelled; for a line that was not ordered, all that was received.
- `shortQuantity`: number (decimal) — The short quantities of the content rows of the line, summed over the handled units.
- `oversuppliedQuantity`: number (decimal) — The oversupplied quantities of the content rows of the line, summed over the handled units.
- `rejectedQuantity`: number (decimal) — The rejected quantities of the content rows of the line, summed over the handled units.
- `receptionDeviationReasonCode`: string, nullable — The reason code of a reception per line, as it was stored. The reason codes of the units are on their rows.
