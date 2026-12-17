# OmniumDespatchAdviceResult

The answer to a despatch advice that was taken in.

**Fields:**

- `result`: string, nullable — `Created` when the despatch advice is new, `Updated` when it was taken in before with other content and its units were built again, and `Unchanged` when the same message was taken in before.
- `delivery`: [`OmniumDelivery`](OmniumDelivery.md)
- `unitCount`: integer (int32) — The number of units (pallets, cartons and other packages with an SSCC or barcode) under the top delivery.
- `warnings`: List<[`OmniumDespatchAdviceWarning`](OmniumDespatchAdviceWarning.md)>, nullable — What Omnium could not take in as sent. The warnings are also stored on the top delivery.

**Used directly by endpoints in:**

- [Purchase Orders | Deliveries](../endpoints/purchase-orders/deliveries.md)
