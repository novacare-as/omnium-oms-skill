# OmniumDespatchAdvicePackage

A package of a despatch advice: the shipment, a pallet, a carton or another package. A package with a usable SSCC or
carrier package ID becomes a delivery of its own (a unit) under the delivery of its parent. A package without one gets
no delivery, and its items go on the delivery above it.

**Fields:**

- `hierarchyIdentity`: string, nullable — The ID of the package within the message.
- `parentHierarchyIdentity`: string, nullable — The hierarchy identity of the package this one stands on or is packed in. Empty for a package directly on the shipment.
- `packageType`: string, nullable — The package type: `shipment` for the shipment as a whole, CT or BX for a carton, PX or PE for a pallet.
- `sscc`: string, nullable — The SSCC on the label, 18 digits. A leading 00 is removed. An empty value or one with only zeros is no SSCC.
- `carrierPackageId`: string, nullable — Another code on the package, such as the carrier's package ID. Stored as the barcode of the unit.
- `trackingUrl`: string, nullable — A link to track the package.
- `properties`: Dictionary<string, string>, nullable — Other data of the package, stored as they come in the properties of the unit.
- `items`: List<[`OmniumDespatchAdviceItem`](OmniumDespatchAdviceItem.md)>, nullable — The items in the package.
