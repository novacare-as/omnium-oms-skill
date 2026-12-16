# OmniumReceivingAdviceUnit

One unit of a despatch advice (a pallet, a carton) and what was received of it.

**Fields:**

- `deliveryId`: string, nullable — ID of the unit delivery.
- `parentDeliveryId`: string, nullable — ID of the delivery the unit is on: a pallet, or the top delivery.
- `unitType`: string, nullable — Pallet, Carton, Parcel, RollCage, Container or Other, mapped from the package type the sender stated.
- `sscc`: string, nullable — The SSCC of the unit.
- `barcode`: string, nullable — Another barcode of the unit, such as a carrier package ID.
- `deliveryStatus`: string, nullable — The status of the unit delivery.
- `isHandled`: boolean — True when the unit is received or marked Missing, Damaged or Refused. The rows of a unit that is not handled have no received quantity and no differences.
- `isReceived`: boolean — True when the unit is received without a deviation for the unit as a whole.
- `hasDeviation`: boolean — True when the unit is marked Missing, Damaged or Refused, or a content row was received with another quantity than advised.
- `receptionDeviation`: string, nullable — The condition of the unit as a whole: `Missing` (it did not arrive), `Damaged` (it arrived damaged and was not taken into stock) or `Refused` (the store did not accept it). Empty for a unit without such a deviation.
- `receptionDeviationNote`: string, nullable — The note the store gave with the reception deviation.
- `receptionMode`: string, nullable — `AsAdvised` when the unit was received as the despatch advice states it, `ContentChecked` when its content was counted.
- `receivedDate`: string (date-time), nullable — When the unit was received or marked.
- `receivedBy`: string, nullable — Who received or marked the unit.
- `receptionId`: string, nullable — The ID of the stock booking of the unit, as GoodsReceptionId on its inventory transactions.
- `rows`: List<[`OmniumReceivingAdviceUnitRow`](OmniumReceivingAdviceUnitRow.md)>, nullable — The content of the unit. A pallet that holds only cartons has no rows of its own.
