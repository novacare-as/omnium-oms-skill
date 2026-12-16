# Purchase Orders | Deliveries

Source: https://api.omnium.no/documentation

> Deliveries

Generated from the Omnium OpenAPI spec by `scripts/sync-api.ts` — do not edit by hand.
Common conventions and standard error responses (429, 500) are in `api/_INDEX.md`.

---

## `GET /api/Deliveries/{deliveryId}`

**Get delivery**

Operation ID: `DeliveriesGetDelivery`

**Required role:** one of `ApiOwner`, `Admin`, `PurchaseOrderAdmin`, `PurchaseOrderRead`.

| Param | In | Type | Required | Description |
|-------|----|------|----------|-------------|
| `deliveryId` | path | string | Yes |  |

**Responses:**

- 200: [`OmniumDelivery`](../../schemas/OmniumDelivery.md) — Success
- 400: Bad Request
- 404: Not Found

---

## `PATCH /api/Deliveries/{deliveryId}`

**Patch delivery**

Operation ID: `DeliveriesPatch`

Patch delivery

**Required role:** one of `ApiOwner`, `Admin`, `PurchaseOrderAdmin`.

| Param | In | Type | Required | Description |
|-------|----|------|----------|-------------|
| `deliveryId` | path | string | Yes | Delivery ID to patch |

**Request body:** [`OmniumDeliveryPatch`](../../schemas/OmniumDeliveryPatch.md) — Delivery patch

**Responses:**

- 200: [`OmniumDeliveryPatch`](../../schemas/OmniumDeliveryPatch.md) — Success
- 400: Bad Request

---

## `DELETE /api/Deliveries/{deliveryId}`

**Delete delivery**

Operation ID: `DeliveriesDelete`

**Required role:** one of `ApiOwner`, `Admin`, `PurchaseOrderAdmin`.

| Param | In | Type | Required | Description |
|-------|----|------|----------|-------------|
| `deliveryId` | path | string | Yes |  |

**Responses:**

- 200: Delivery is deleted, with the units of a despatch advice below it
- 400: Invalid request
- 404: Delivery not found
- 409: string — The delivery is a received unit of a despatch advice, or has a received unit below it

---

## `GET /api/Deliveries/{deliveryId}/PurchaseOrderLines`

**Get delivery purchase order lines**

Operation ID: `DeliveriesGetDeliveryPurchaseOrderLines`

For a unit of a despatch advice (a pallet or a carton), the content of the unit, each row as its order line on
the top delivery, with the advised quantity of the unit as quantity and the received quantity of the unit as
delivered quantity.

**Required role:** one of `ApiOwner`, `Admin`, `PurchaseOrderAdmin`, `PurchaseOrderRead`.

| Param | In | Type | Required | Description |
|-------|----|------|----------|-------------|
| `deliveryId` | path | string | Yes |  |

**Responses:**

- 200: List<[`OmniumPurchaseOrderLine`](../../schemas/OmniumPurchaseOrderLine.md)> — Success
- 400: Bad Request
- 404: Not Found

---

## `GET /api/Deliveries/{deliveryId}/ReceivingAdvice`

**Get the receiving advice of a delivery**

Operation ID: `DeliveriesGetReceivingAdvice`

What was received against what was advised, for the ERP to turn into a receiving advice (EANCOM RECADV or the
Peppol Receipt Advice) when the supplier wants one. Omnium sends no such message itself. Read only.

Asked for the top delivery of a despatch advice, or for any unit of it, the answer covers the whole despatch
advice, and topDeliveryId names the top delivery. It has the units in tree order with their content rows, the
order lines of the top delivery with the quantities of their units summed, and the warnings of the intake. Asked
for a delivery in no despatch advice, it covers the order lines of that delivery, with scope Delivery.

The short, oversupplied and rejected quantities of a row are measured against the advised quantity, and only
once its unit is received or marked: a unit that is not received yet is never short. A unit marked Missing is
short, a unit marked Damaged or Refused is rejected, and in a received unit a row counted below the advised
quantity is short and one counted above it is oversupplied. Goods that are in no unit, and receptions per line,
show in the received quantity of the order line.

**Required role:** one of `ApiOwner`, `Admin`, `PurchaseOrderAdmin`, `PurchaseOrderRead`.

| Param | In | Type | Required | Description |
|-------|----|------|----------|-------------|
| `deliveryId` | path | string | Yes | The top delivery, a unit, or any other delivery |

**Responses:**

- 200: [`OmniumReceivingAdvice`](../../schemas/OmniumReceivingAdvice.md) — The receiving advice
- 400: The delivery ID is missing
- 404: The delivery, or the top delivery of the unit, was not found

---

## `POST /api/Deliveries/Search`

**Search deliveries**

Operation ID: `DeliveriesSearch`

Search deliveries

**Required role:** one of `ApiOwner`, `Admin`, `PurchaseOrderAdmin`, `PurchaseOrderRead`.

**Request body:** [`OmniumDeliverySearchRequest`](../../schemas/OmniumDeliverySearchRequest.md) — Search request object for deliveries

**Responses:**

- 200: [`OmniumDeliveryOmniumSearchResult`](../../schemas/OmniumDeliveryOmniumSearchResult.md) — Success
- 400: Bad Request
- 404: Not Found

---

## `POST /api/Deliveries/CreateDelivery/{purchaseOrderId}`

**Create delivery with purchase order lines. Use either SKU or Code to identify line items. Package SKU ID can be set but is not required.**

Operation ID: `DeliveriesCreateDelivery`

Create delivery from order lines. Use either SKU or Code to identify line items. Package SKU ID can be set but is not required.

**Required role:** one of `ApiOwner`, `Admin`, `PurchaseOrderAdmin`, `PurchaseOrderRead`.

| Param | In | Type | Required | Description |
|-------|----|------|----------|-------------|
| `purchaseOrderId` | path | string | Yes |  |
| `existingDeliveryId` | query | string | No | If set, the purchase order lines will be added to the existing delivery |
| `cancelRemainingLineItems` | query | boolean | No | If true, remaining line items on purchase order will be cancelled |
| `expectedDeliveryDate` | query | string (date-time) | No |  |
| `barcode` | query | string | No | Use this to add barcode to the shipment. Used for goodsreception |
| `newDeliveryId` | query | string | No | You can pick the Id of the new delivery. Do this at your own responsibility. |
| `preventDuplicateLineItems` | query | boolean | No | If true, the request will fail with BadRequest if duplicate line item IDs are found |

**Request body:** List<[`OmniumPurchaseOrderLineReference`](../../schemas/OmniumPurchaseOrderLineReference.md)>

**Responses:**

- 200: [`OmniumDelivery`](../../schemas/OmniumDelivery.md) — Success
- 400: Bad Request
- 404: Not Found

---

## `POST /api/Deliveries/DespatchAdvice`

**Take in a despatch advice (ASN) and build its delivery tree**

Operation ID: `DeliveriesTakeInDespatchAdvice`

Creates the top delivery of the shipment with the order lines of the message, one delivery per package with a
usable SSCC or carrier package ID (a unit) with its content, and order lines for items that were not ordered.
The order lines stay whole on the top delivery, and the units point at them. When the lines are already on one
delivery that is not received, that delivery becomes the top delivery.

The intake is tolerant: problems such as an unknown barcode or a wrong SSCC check digit are warnings, returned
in the answer and stored on the top delivery. Only these messages are rejected, and then nothing is stored:
more than 500 packages or 5,000 item rows (400), no purchase order in Omnium (404), order lines on deliveries
that cannot become the top delivery, and a message with other content after goods of it are received (409).

The same message sent again changes nothing and is answered with the delivery that exists.

**Required role:** one of `ApiOwner`, `Admin`, `PurchaseOrderAdmin`.

**Request body:** [`OmniumDespatchAdvice`](../../schemas/OmniumDespatchAdvice.md) — The despatch advice

**Responses:**

- 200: [`OmniumDespatchAdviceResult`](../../schemas/OmniumDespatchAdviceResult.md) — Success
- 400: [`OmniumDespatchAdviceRejection`](../../schemas/OmniumDespatchAdviceRejection.md) — Bad Request
- 404: [`OmniumDespatchAdviceRejection`](../../schemas/OmniumDespatchAdviceRejection.md) — Not Found
- 409: [`OmniumDespatchAdviceRejection`](../../schemas/OmniumDespatchAdviceRejection.md) — Conflict

---

## `GET /api/Deliveries/Units/Find`

**Find the units of despatch advices with a scanned code**

Operation ID: `DeliveriesFindUnits`

The code is read as an SSCC where it is one: a GS1-128 prefix, a leading 00, spaces and brackets do not stop a
match. A code that is no SSCC is matched against the barcode of a unit as it is. Only units whose SSCC or barcode
is exactly the code are returned, received units included, and two units with the same SSCC are both returned.
An empty or unreadable code finds nothing. Each unit has the store it is for in warehouseCode, and its top
delivery in rootDeliveryId.

**Required role:** one of `ApiOwner`, `Admin`, `PurchaseOrderAdmin`, `PurchaseOrderRead`.

| Param | In | Type | Required | Description |
|-------|----|------|----------|-------------|
| `code` | query | string | No | The scanned code |

**Responses:**

- 200: List<[`OmniumDelivery`](../../schemas/OmniumDelivery.md)> — The units with the code
- 404: No unit has the code

---

## `POST /api/Deliveries/{deliveryId}/Receive`

**Receive units of a despatch advice**

Operation ID: `DeliveriesReceive`

Receives the delivery and every unit under it that is not received yet, as advised: a pallet with its cartons,
a carton alone, or the top delivery with all its units. The request can name more units of the same despatch
advice, so a row of scans is one call and one booking. When the route names the top delivery and the request
names units, only the named units are received. A named unit can be marked Missing, Damaged or Refused, with a
note, and then nothing is booked for it; or it can carry counted quantities.

The goods are booked once, on the order lines of the top delivery, as a goods reception does, with the reception
ID of each unit as GoodsReceptionId. A unit that is already received is not booked again, and the answer says
who received it and when. A unit books at most what is open on its order lines unless confirmOverDelivery is
set; otherwise it is left open and the answer names the rows. Goods that are in no unit are received per line
with ProcessGoodsReception.

When the content of the units must be checked, by the tenant setting Require content check or because the
despatch advice asks for it, a unit without counted quantities is not received: it is left open with the result
ContentCheckRequired. Counted quantities and Missing, Damaged or Refused are taken as always.

**Required role:** one of `ApiOwner`, `Admin`, `PurchaseOrderAdmin`.

| Param | In | Type | Required | Description |
|-------|----|------|----------|-------------|
| `deliveryId` | path | string | Yes | A unit, or the top delivery of the despatch advice |

**Request body:** [`OmniumDeliveryReceptionRequest`](../../schemas/OmniumDeliveryReceptionRequest.md) — More units, deviations, counted quantities and the confirm of an over-delivery. Optional.

**Responses:**

- 200: [`OmniumDeliveryReceptionResult`](../../schemas/OmniumDeliveryReceptionResult.md) — The reception is done; each unit says what happened to it
- 400: [`OmniumDeliveryReceptionResult`](../../schemas/OmniumDeliveryReceptionResult.md) — The delivery is no despatch advice delivery, or the request is not valid
- 404: [`OmniumDeliveryReceptionResult`](../../schemas/OmniumDeliveryReceptionResult.md) — The delivery was not found
- 409: Another reception of the same despatch advice is in progress

---

## `PUT /api/Deliveries`

**Update delivery**

Operation ID: `DeliveriesUpdate`

Update delivery

**Required role:** one of `ApiOwner`, `Admin`, `PurchaseOrderAdmin`.

**Request body:** [`OmniumDelivery`](../../schemas/OmniumDelivery.md) — Delivery

**Responses:**

- 200: [`OmniumDelivery`](../../schemas/OmniumDelivery.md) — Success
- 400: Bad Request
- 404: Not Found

---

## `PUT /api/Deliveries/UpdateMany`

**Update many deliveries**

Operation ID: `DeliveriesUpdateMany`

Update many deliveries

**Required role:** one of `ApiOwner`, `Admin`, `PurchaseOrderAdmin`.

**Request body:** List<[`OmniumDelivery`](../../schemas/OmniumDelivery.md)> — Deliveries

**Responses:**

- 200: [`OmniumDelivery`](../../schemas/OmniumDelivery.md) — Success
- 400: Bad Request

---

## `POST /api/Deliveries/{deliveryId}/AddPublicDeliveryComment`

**Add public delivery comment**

Operation ID: `DeliveriesAddPublicDeliveryComment`

Add public delivery comment

**Required role:** one of `ApiOwner`, `Admin`, `PurchaseOrderAdmin`, `PurchaseOrderRead`.

| Param | In | Type | Required | Description |
|-------|----|------|----------|-------------|
| `deliveryId` | path | string | Yes |  |

**Request body:** [`OmniumComment`](../../schemas/OmniumComment.md)

**Responses:**

- 200: List<[`OmniumComment`](../../schemas/OmniumComment.md)> — Success
- 400: Bad Request
- 404: Not Found

---

## `POST /api/Deliveries/{deliveryId}/AddInternalDeliveryComment`

**Add internal delivery comment**

Operation ID: `DeliveriesAddInternalDeliveryComment`

Add internal delivery comment

**Required role:** one of `ApiOwner`, `Admin`, `PurchaseOrderAdmin`, `PurchaseOrderRead`.

| Param | In | Type | Required | Description |
|-------|----|------|----------|-------------|
| `deliveryId` | path | string | Yes |  |

**Request body:** [`OmniumComment`](../../schemas/OmniumComment.md)

**Responses:**

- 200: List<[`OmniumComment`](../../schemas/OmniumComment.md)> — Success
- 400: Bad Request
- 404: Not Found

---

## `POST /api/Deliveries/ProcessGoodsReception`

**Process goods reception**

Operation ID: `DeliveriesProcessGoodsReception`

Process goods reception

**Required role:** one of `ApiOwner`, `Admin`, `PurchaseOrderAdmin`.

**Request body:** List<[`OmniumDeliveryGoodsReceptionLine`](../../schemas/OmniumDeliveryGoodsReceptionLine.md)>

**Responses:**

- 200: Success
- 400: Bad Request

---

## `POST /api/Deliveries/{deliveryId}/ProcessGoodsReception`

**Process goods reception**

Operation ID: `DeliveriesProcessGoodsReceptionForDelivery`

On a unit of a despatch advice (a pallet or a carton), the lines are the counted content of that unit: a row of
the unit that the lines leave out is received with 0, and receptionDeviationReasonCode on a line says why a
quantity differs from the advised. The goods are booked on the order lines of the top delivery, at most what is
open on them unless confirmOverDelivery is set. The answer is then the result of the unit reception, with 409
when the unit was not received. The units under it are not received.

**Required role:** one of `ApiOwner`, `Admin`, `PurchaseOrderAdmin`.

| Param | In | Type | Required | Description |
|-------|----|------|----------|-------------|
| `deliveryId` | path | string | Yes | Id of delivery containing the line items |
| `confirmOverDelivery` | query | boolean | No | For a unit of a despatch advice: book a line also when it is more than is open on its order line |

**Request body:** List<[`OmniumDeliveryGoodsReceptionLine`](../../schemas/OmniumDeliveryGoodsReceptionLine.md)>

**Responses:**

- 200: Success
- 400: Bad Request
