# OmniumReceivingAdvice

What was received of a despatch advice against what was advised, per unit, per content row of a unit and per order
line. It holds the facts of a receiving advice (EANCOM RECADV or the Peppol Receipt Advice): the received, short,
oversupplied and rejected quantities with the reasons, and the condition of each unit.

**Fields:**

- `requestedDeliveryId`: string, nullable — ID of the delivery the advice was asked for: the top delivery, one of its units, or a delivery in no despatch advice.
- `topDeliveryId`: string, nullable — ID of the delivery the advice is for: the top delivery of the despatch advice, also when a unit was asked for, or the delivery itself when it is in no despatch advice.
- `scope`: string, nullable — `DespatchAdvice`: the whole despatch advice, the top delivery with its order lines and every unit under it. `Delivery`: a delivery in no despatch advice, with its order lines only.
- `despatchAdviceNumber`: string, nullable — The sender's despatch advice number.
- `despatchAdviceDate`: string (date-time), nullable — The date of the despatch advice, as the sender stated it.
- `deliveryStatus`: string, nullable — The status of the top delivery.
- `warehouseCode`: string, nullable — The store the goods are for.
- `consigneeGln`: string, nullable — The GLN of the receiver, as the despatch advice stated it.
- `supplierId`: string, nullable — ID of the supplier in Omnium.
- `supplierName`: string, nullable — The name of the supplier, as the despatch advice stated it, or as the purchase order has it.
- `supplierGln`: string, nullable — The GLN of the supplier, as the despatch advice stated it.
- `purchaseOrders`: List<[`OmniumReceivingAdvicePurchaseOrder`](OmniumReceivingAdvicePurchaseOrder.md)>, nullable — The purchase orders the goods were ordered on.
- `created`: string (date-time), nullable — When the delivery was created: for a despatch advice, when it was first taken in.
- `estimatedTimeOfDeparture`: string (date-time), nullable — When the goods left the supplier.
- `estimatedTimeOfArrival`: string (date-time), nullable — When the goods are expected in the store.
- `firstReceivedDate`: string (date-time), nullable — The first time goods of the delivery were received: the earliest received date of a unit or first received date of an order line.
- `lastReceivedDate`: string (date-time), nullable — The last time goods of the delivery were received, as far as Omnium records it: the latest received date of a unit or first received date of an order line.
- `childDeliveryCount`: integer (int32) — The number of units in Omnium.Public.Deliveries.Models.OmniumReceivingAdvice.Units.
- `receivedChildDeliveryCount`: integer (int32) — The number of units that are received: completed without a deviation for the unit as a whole. A pallet counts once its last carton is handled.
- `deviationChildDeliveryCount`: integer (int32) — The number of units with a deviation: marked Missing, Damaged or Refused, or with a content row received with another quantity than advised. A received unit with such a row counts here and as received.
- `openChildDeliveryCount`: integer (int32) — The number of units that are neither received nor marked.
- `isReceptionComplete`: boolean — True when every unit is received or marked, and every order line has received what it holds outside the units (see Omnium.Public.Deliveries.Models.OmniumReceivingAdviceLine.InNoUnitQuantity) or has nothing left open.
- `units`: List<[`OmniumReceivingAdviceUnit`](OmniumReceivingAdviceUnit.md)>, nullable — The units (pallets, cartons and other packages with an SSCC or barcode) in tree order: each unit is followed by the units under it, and Omnium.Public.Deliveries.Models.OmniumReceivingAdviceUnit.ParentDeliveryId tells which unit or top delivery it is on.
- `lines`: List<[`OmniumReceivingAdviceLine`](OmniumReceivingAdviceLine.md)>, nullable — The order lines of the top delivery, with the quantities of the units summed per line. Goods that are in no unit, and a reception per line, show only here.
- `warnings`: List<[`OmniumDespatchAdviceWarning`](OmniumDespatchAdviceWarning.md)>, nullable — The warnings of the despatch advice intake, stored on the top delivery.

**Used directly by endpoints in:**

- [Purchase Orders | Deliveries](../endpoints/purchase-orders/deliveries.md)
