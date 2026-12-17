# OmniumDespatchAdvice

A despatch advice (ASN): the supplier's message that goods are on their way. It has the shape of the source message:
a header, and the packages with their items inside. The shipment, a pallet and a carton are all packages, and a
package names its parent by its hierarchy identity.

**Fields:**

- `despatchAdviceNumber`: string, nullable — The sender's number of the despatch advice. Required. The same number from the same supplier is the same despatch advice: sent again with the same content it changes nothing, and with other content it builds the units again while nothing is received.
- `despatchAdviceDate`: string (date-time), nullable — The date of the despatch advice.
- `shippingDate`: string (date-time), nullable — When the goods are shipped. Stored as the estimated time of departure.
- `estimatedDeliveryDate`: string (date-time), nullable — When the goods are expected at the store. Stored as the estimated time of arrival.
- `purchaseOrderNumber`: string, nullable — The buyer's order number, which is the purchase order number in Omnium. It covers every item that names no purchase order of its own.
- `purchaseOrderId`: string, nullable — Omnium's purchase order ID, for a sender that knows it. Used when no purchase order number is given or found.
- `supplier`: [`OmniumDespatchAdviceParty`](OmniumDespatchAdviceParty.md)
- `consignee`: [`OmniumDespatchAdviceParty`](OmniumDespatchAdviceParty.md)
- `trackingNumber`: string, nullable — The carrier's tracking number of the shipment.
- `trackingUrl`: string, nullable — A link to track the shipment.
- `carrier`: string, nullable — The carrier.
- `isContentCheckRequired`: boolean — The sender asks for the content of the units to be checked at reception.
- `cancelRemainingQuantities`: boolean — The supplier sends no more on the order lines of this despatch advice, so what is left on them is cancelled.
- `properties`: Dictionary<string, string>, nullable — Other data of the message, such as weight, volume, total packages and shipment number. Stored as they come in the properties of the delivery.
- `packages`: List<[`OmniumDespatchAdvicePackage`](OmniumDespatchAdvicePackage.md)>, nullable — The packages of the message, in the order of the message, each with its items inside. At most 500 packages and 5,000 item rows.

**Used directly by endpoints in:**

- [Purchase Orders | Deliveries](../endpoints/purchase-orders/deliveries.md)
