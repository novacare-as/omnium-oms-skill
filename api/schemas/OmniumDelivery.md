# OmniumDelivery

Delivery model for purchase orders

**Fields:**

- `id`: string, nullable — ID of the delivery.
- `modified`: string (date-time), nullable — Date and time when the delivery was last modified.
- `created`: string (date-time), nullable — Date and time when the delivery was created.
- `isCounted`: boolean — Indicates whether the delivery quantity has been verified before goods reception.
- `deliveryTrackingNumber`: string, nullable — Tracking number associated with the delivery.
- `deliveryTrackingLink`: string, nullable — Tracking link associated with the delivery.
- `warehouseCode`: string, nullable — Code of the receiving warehouse associated with the delivery.
- `supplierWarehouseCode`: string, nullable — Code of the supplier warehouse associated with the delivery (Internal transfers).
- `deliveryProvider`: string, nullable — Provider of the delivery.
- `invoiceNumber`: string, nullable — Invoice number associated with the delivery.
- `estimatedTimeOfDeparture`: string (date-time), nullable — Estimated time of departure for the delivery.
- `estimatedTimeOfArrival`: string (date-time), nullable — Estimated time of arrival for the delivery.
- `invoiceDate`: string (date-time), nullable — Invoice date associated with the delivery.
- `properties`: List<[`OmniumPropertyItem`](OmniumPropertyItem.md)>, nullable — List of properties associated with the delivery.
- `deliveryNotes`: List<[`OmniumComment`](OmniumComment.md)>, nullable — List of internal comments
- `publicDeliveryNotes`: List<[`OmniumComment`](OmniumComment.md)>, nullable — List of public comments
- `suppliers`: List<string>, nullable — List of suppliers
- `supplierIds`: List<string>, nullable — List of supplier Ids
- `deliveryStatus`: string, nullable — Status of the delivery.
- `isAutoDeliveryStatusDisabled`: boolean — Disables automatic calculation of DeliveryStatus, allowing it to be set manually
- `orderType`: string, nullable — Purchase order type (InternalTransfer or PurchaseOrder)
- `tags`: List<string>, nullable — Delivery tags (Used for grouping / filtering deliveries)
- `barcode`: string, nullable — Any other code for the delivery, such as the carrier's package id. A scan of it finds the delivery in goods reception. Kept as it is when an update leaves it out.
- `externalIds`: List<[`OmniumExternalId`](OmniumExternalId.md)>, nullable — IDs of the delivery in other systems. Kept as they are when an update leaves them out.
- `sscc`: string, nullable — The SSCC of a unit delivery (a pallet or a carton), 18 digits. Empty on the top delivery of a despatch advice and on ordinary deliveries. Set by Omnium, read-only.
- `parentDeliveryId`: string, nullable — ID of the delivery this unit stands on or belongs to. Empty on the top delivery. Set by Omnium, read-only.
- `rootDeliveryId`: string, nullable — ID of the top delivery of the despatch advice this unit belongs to. Set by Omnium, read-only.
- `unitType`: string, nullable — The kind of unit: Shipment, Pallet, Carton, Parcel, RollCage, Container or Other. Set by Omnium, read-only.
- `despatchAdviceNumber`: string, nullable — The sender's despatch advice number, on the top delivery. Set by Omnium, read-only.
- `despatchAdviceHash`: string, nullable — A hash of the despatch advice message that built the delivery, on the top delivery. Set by Omnium, read-only.
- `isContentCheckRequired`: boolean — The sender asks for the content of the units to be checked, on the top delivery. Set by Omnium, read-only.
- `childDeliveryCount`: integer (int32) — The number of units below this delivery, on all levels. Set by Omnium, read-only.
- `receivedChildDeliveryCount`: integer (int32) — The number of units below this delivery that are received. Set by Omnium, read-only.
- `deviationChildDeliveryCount`: integer (int32) — The number of units below this delivery with a deviation. Set by Omnium, read-only.
- `receptionId`: string, nullable — ID of the booking of the unit's goods. Set by Omnium, read-only.
- `receptionDeviation`: string, nullable — A deviation for the unit as a whole: Missing, Damaged or Refused. Set by Omnium, read-only.
- `receivedDate`: string (date-time), nullable — When the unit was received. Set by Omnium, read-only.
- `receivedBy`: string, nullable — Who received the unit. Set by Omnium, read-only.
- `receptionMode`: string, nullable — How the unit was received: AsAdvised or ContentChecked. Set by Omnium, read-only.
- `unitLines`: List<[`OmniumDeliveryUnitLine`](OmniumDeliveryUnitLine.md)>, nullable — The content of a unit. Empty on the top delivery and on ordinary deliveries. Set by Omnium, read-only.

**Used directly by endpoints in:**

- [Purchase Orders | Deliveries](../endpoints/purchase-orders/deliveries.md)
