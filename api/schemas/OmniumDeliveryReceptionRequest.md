# OmniumDeliveryReceptionRequest

A reception of units of a despatch advice. The delivery in the route is received with every unit under it that is not
received yet, as advised. Omnium.Public.Deliveries.Models.OmniumDeliveryReceptionRequest.Units names more units of the same despatch advice, so a row of scans is one
call and one booking. When the route names the top delivery and the request names units, only the named units are
received.

**Fields:**

- `units`: List<[`OmniumDeliveryUnitReception`](OmniumDeliveryUnitReception.md)>, nullable — More units of the same despatch advice, each received with the units under it. An entry for the delivery in the route, or for a unit under a named one, gives that unit a deviation or counted quantities.
- `confirmOverDelivery`: boolean — Books a row also when it is more than is open on its order line. Without it, a unit with such a row is left open, and the answer names the rows.

**Used directly by endpoints in:**

- [Purchase Orders | Deliveries](../endpoints/purchase-orders/deliveries.md)
