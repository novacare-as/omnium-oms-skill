# OmniumDeliveryUnitReception

One unit in a reception, with what differs from receiving it as advised.

**Fields:**

- `deliveryId`: string, nullable — ID of the unit delivery.
- `receptionDeviation`: string, nullable — `Missing`, `Damaged` or `Refused`, for the unit as a whole and the units under it. Nothing is booked for such a unit.
- `note`: string, nullable — A note on the deviation, written in the delivery notes of the unit.
- `lines`: List<[`OmniumDeliveryUnitLineReception`](OmniumDeliveryUnitLineReception.md)>, nullable — The quantities that were counted in the unit. A row of the unit that is left out is received with 0. Leave it empty to receive the unit as advised.
