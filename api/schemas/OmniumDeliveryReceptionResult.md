# OmniumDeliveryReceptionResult

The answer to a reception of units of a despatch advice.

**Fields:**

- `outcome`: string, nullable — `Received` when every unit is handled now or was handled before, `PartlyReceived` when some units are left open, `NotReceived` when no unit is handled. A request that is not carried out has `NotFound`, `NotInTree` or `Invalid`, with the reason in Omnium.Public.Deliveries.Models.OmniumDeliveryReceptionResult.Message.
- `message`: string, nullable — Why the request was not carried out.
- `topDeliveryId`: string, nullable — ID of the top delivery: the shipment the units belong to.
- `warehouseCode`: string, nullable — The store the despatch advice is for.
- `childDeliveryCount`: integer (int32) — The number of units under the top delivery.
- `receivedChildDeliveryCount`: integer (int32) — The number of received units under the top delivery, after the reception.
- `deviationChildDeliveryCount`: integer (int32) — The number of units with a deviation under the top delivery, after the reception.
- `units`: List<[`OmniumDeliveryUnitReceptionResult`](OmniumDeliveryUnitReceptionResult.md)>, nullable — Each unit the call handled or left open, the units under a named unit included.

**Used directly by endpoints in:**

- [Purchase Orders | Deliveries](../endpoints/purchase-orders/deliveries.md)
