# OmniumDeliveryUnitReceptionResult

What a reception did with one unit.

**Fields:**

- `deliveryId`: string, nullable — ID of the unit delivery.
- `parentDeliveryId`: string, nullable — ID of the delivery the unit is under: a pallet, or the top delivery.
- `sscc`: string, nullable — The SSCC of the unit.
- `barcode`: string, nullable — Another barcode of the unit, such as a carrier package ID.
- `unitType`: string, nullable — Pallet, Carton, Parcel, RollCage, Container or Other.
- `warehouseCode`: string, nullable — The store the unit is for.
- `result`: string, nullable — `Received`: the goods are booked and the unit is completed. `Deviation`: the unit is marked Missing, Damaged or Refused, and nothing is booked. `AlreadyReceived`: the unit was handled before, see Omnium.Public.Deliveries.Models.OmniumDeliveryUnitReceptionResult.ReceivedBy and Omnium.Public.Deliveries.Models.OmniumDeliveryUnitReceptionResult.ReceivedDate. `OverDelivery`: a row is more than is open on its order line and the over-delivery was not confirmed. `OrderLineMissing`: the order line of a row is no longer on the top delivery. `NotInTree`: the delivery is no unit of this despatch advice. The last three leave the unit open, and Omnium.Public.Deliveries.Models.OmniumDeliveryUnitReceptionResult.RowIssues names the rows. `ContentCheckRequired`: the unit was to be received as advised, but its content must be checked, by the tenant setting Require content check or because the despatch advice asks for it; the unit is left open until it is received with counted lines or marked with a deviation.
- `receptionId`: string, nullable — The ID of the stock booking of the unit, as GoodsReceptionId on its inventory transactions.
- `receptionDeviation`: string, nullable — Missing, Damaged or Refused, when the unit is marked so.
- `receptionMode`: string, nullable — AsAdvised or ContentChecked.
- `receivedDate`: string (date-time), nullable — When the unit was handled.
- `receivedBy`: string, nullable — Who handled the unit.
- `rowIssues`: List<[`OmniumDeliveryReceptionRowIssue`](OmniumDeliveryReceptionRowIssue.md)>, nullable — The rows that kept the unit open.
