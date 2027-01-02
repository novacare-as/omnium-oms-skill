# Products | Inventory Counts

Source: https://api.omnium.no/documentation

> Inventory counts (stocktaking): create a count, register counted quantities and apply the deviations to the inventory.

Generated from the Omnium OpenAPI spec by `scripts/sync-api.ts` — do not edit by hand.
Common conventions and standard error responses (429, 500) are in `api/_INDEX.md`.

---

## `GET /api/InventoryCounts/{inventoryCountId}`

**Get an inventory count**

Operation ID: `InventoryCountsGet`

**Required role:** one of `ApiOwner`, `Admin`, `InventoryAdmin`, `InventoryRead`.

| Param | In | Type | Required | Description |
|-------|----|------|----------|-------------|
| `inventoryCountId` | path | string | Yes | ID of the inventory count |

**Responses:**

- 200: [`OmniumInventoryCount`](../../schemas/OmniumInventoryCount.md) — Success
- 400: string — Bad Request
- 404: string — Not Found

---

## `DELETE /api/InventoryCounts/{inventoryCountId}`

**Delete an inventory count and all its lines**

Operation ID: `InventoryCountsDelete`

**Required role:** one of `ApiOwner`, `Admin`, `InventoryAdmin`.

| Param | In | Type | Required | Description |
|-------|----|------|----------|-------------|
| `inventoryCountId` | path | string | Yes | ID of the inventory count |

**Responses:**

- 200: Success
- 400: string — Bad Request
- 404: string — Not Found

---

## `POST /api/InventoryCounts/Search`

**Search inventory counts**

Operation ID: `InventoryCountsSearch`

**Required role:** one of `ApiOwner`, `Admin`, `InventoryAdmin`, `InventoryRead`.

**Request body:** [`OmniumInventoryCountSearchRequest`](../../schemas/OmniumInventoryCountSearchRequest.md) — Search request for inventory counts

**Responses:**

- 200: [`OmniumInventoryCountOmniumSearchResult`](../../schemas/OmniumInventoryCountOmniumSearchResult.md) — Success
- 400: string — Bad Request

---

## `POST /api/InventoryCounts`

**Create an inventory count**

Operation ID: `InventoryCountsCreate`

The count is created open for the given warehouse. Lines given in the request are added right away, with the
current inventory of the warehouse as their original quantity. A SKU that does not exist is rejected with 400
before the count is created.

**Required role:** one of `ApiOwner`, `Admin`, `InventoryAdmin`.

**Request body:** [`OmniumInventoryCountCreateRequest`](../../schemas/OmniumInventoryCountCreateRequest.md) — The warehouse to count, a name, and optionally the first lines

**Responses:**

- 200: [`OmniumInventoryCount`](../../schemas/OmniumInventoryCount.md) — Success
- 400: string — Bad Request

---

## `POST /api/InventoryCounts/{inventoryCountId}/Items/Search`

**Search the lines of an inventory count**

Operation ID: `InventoryCountsSearchItems`

Each line also carries the current inventory of the SKU in the counted warehouse.

**Required role:** one of `ApiOwner`, `Admin`, `InventoryAdmin`, `InventoryRead`.

| Param | In | Type | Required | Description |
|-------|----|------|----------|-------------|
| `inventoryCountId` | path | string | Yes | ID of the inventory count |

**Request body:** [`OmniumInventoryCountItemSearchRequest`](../../schemas/OmniumInventoryCountItemSearchRequest.md) — Paging, free text and sort order. Without a body, the first 100 lines are returned.

**Responses:**

- 200: [`OmniumInventoryCountItemOmniumSearchResult`](../../schemas/OmniumInventoryCountItemOmniumSearchResult.md) — Success
- 400: string — Bad Request
- 404: string — Not Found

---

## `PUT /api/InventoryCounts/{inventoryCountId}/Items`

**Add lines to an inventory count or set their counted quantity**

Operation ID: `InventoryCountsPutItems`

A SKU that is not in the count yet is added with the current inventory of the warehouse as its original
quantity. A SKU that is in the count gets the given counted quantity, and is applied again when the count is
completed. On a line that count sessions in the In-Store app have counted on, the counted quantity is the total
of the line: each session keeps its own count, and the difference to the given total is put in the count without
a session. A SKU that does not exist is rejected with 400 before anything is saved. A completed count is
rejected with 409: make a new count to count again.

The first counted quantity of a line reads its original quantity again from the inventory, so the line is
measured against the inventory from when it was counted. Send `countedAt` with a quantity that was counted
earlier than it is sent.

**Required role:** one of `ApiOwner`, `Admin`, `InventoryAdmin`.

| Param | In | Type | Required | Description |
|-------|----|------|----------|-------------|
| `inventoryCountId` | path | string | Yes | ID of the inventory count |

**Request body:** List<[`OmniumInventoryCountItemUpdate`](../../schemas/OmniumInventoryCountItemUpdate.md)> — The SKUs and their counted quantities, at most 1000 per request

**Responses:**

- 200: [`OmniumInventoryCountItemOmniumResult`](../../schemas/OmniumInventoryCountItemOmniumResult.md) — Success
- 400: string — Bad Request
- 404: string — Not Found
- 409: string — Conflict

---

## `DELETE /api/InventoryCounts/{inventoryCountId}/Items/{skuId}`

**Remove a line from an inventory count**

Operation ID: `InventoryCountsDeleteItem`

**Required role:** one of `ApiOwner`, `Admin`, `InventoryAdmin`.

| Param | In | Type | Required | Description |
|-------|----|------|----------|-------------|
| `inventoryCountId` | path | string | Yes | ID of the inventory count |
| `skuId` | path | string | Yes | SKU ID of the line |

**Responses:**

- 200: Success
- 400: string — Bad Request
- 404: string — Not Found
- 409: string — Conflict

---

## `POST /api/InventoryCounts/{inventoryCountId}/Complete`

**Complete an inventory count: apply the counted quantities to the inventory of the warehouse**

Operation ID: `InventoryCountsComplete`

Every line that is not applied yet is applied. On a count with `isMeasuredAgainstOriginalQuantity`, each
counted line is compared with the inventory from when it was counted: its `originalQuantity` with the
inventory transactions until `countedAt`. The difference is added to the inventory, so sales and receptions
after the count are kept, and a line that is not counted is left unless setNotCountedToZero
is true.

A count without `isMeasuredAgainstOriginalQuantity` books the difference between the counted quantity and the current inventory for
every line, counted or not.

The count is then marked completed, also when every line matched the inventory. A completed count is rejected
with 409, and so is a count that is being completed by another request or has a count session being deleted:
try again in a moment. A count with a line counted below zero, as a correction can leave it, is rejected with
409 too, and nothing is applied: correct the line first.

**Required role:** one of `ApiOwner`, `Admin`, `InventoryAdmin`.

| Param | In | Type | Required | Description |
|-------|----|------|----------|-------------|
| `inventoryCountId` | path | string | Yes | ID of the inventory count |
| `setNotCountedToZero` | query | boolean | No | True to set the inventory of the lines that are not counted to 0 |

**Responses:**

- 200: [`OmniumInventoryCount`](../../schemas/OmniumInventoryCount.md) — Success
- 400: string — Bad Request
- 404: string — Not Found
- 409: string — Conflict
