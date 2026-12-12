# Inventory Counts API

Source: https://docs.omnium.no/docs/Inventory/inventory-counts-api

> Create, fill in, search and complete inventory counts (stocktaking) of a warehouse through the API, and read the count session counts on each line.

An inventory count (stocktaking) holds one line per SKU of one warehouse. You register the counted quantity on each line, and completing the count applies the deviations to the inventory of the warehouse. Counts made in the Omnium UI, in the In-Store app and through the API are the same counts, so you can read and complete a count through the API that employees counted in the store.

When several employees count parts of the same count in [count sessions](count-sessions.md), each line also holds the count of every session. The API returns these counts, but it does not start sessions or save counts in a session: a quantity you save through the API is the total for the line.

## Endpoints

| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/api/InventoryCounts/{inventoryCountId}` | Get an inventory count |
| `POST` | `/api/InventoryCounts/Search` | Search inventory counts |
| `POST` | `/api/InventoryCounts` | Create an inventory count, optionally with its first lines |
| `DELETE` | `/api/InventoryCounts/{inventoryCountId}` | Delete an inventory count and all its lines |
| `POST` | `/api/InventoryCounts/{inventoryCountId}/Items/Search` | Search the lines of an inventory count |
| `PUT` | `/api/InventoryCounts/{inventoryCountId}/Items` | Add lines or set their counted quantity |
| `DELETE` | `/api/InventoryCounts/{inventoryCountId}/Items/{skuId}` | Remove a line from an inventory count |
| `POST` | `/api/InventoryCounts/{inventoryCountId}/Complete` | Apply the counted quantities to the inventory of the warehouse |

Reading and searching need inventory read access. Creating, changing, deleting and completing a count need inventory admin access.

## Inventory count model

| Field | Type | Description |
| --- | --- | --- |
| `Id` | string | ID of the inventory count |
| `Name` | string | Name of the inventory count |
| `WarehouseCode` | string | Code of the warehouse that is counted |
| `WarehouseName` | string | Name of the warehouse that is counted |
| `UserId` | string | ID of the user who created the count |
| `UserName` | string | Name of the user who created the count |
| `IsCompleted` | bool | `true` when the counted quantities have been applied to the inventory |
| `CompletedDate` | datetime | When the counted quantities were applied. `null` until the count is completed. |
| `CompletedUserId` | string | ID of the user who completed the count |
| `CompletedUserName` | string | Name of the user who completed the count |
| `ExternalReference` | string | ID of the count in the system it was imported from, such as a POS stocktaking. `null` for a count made in Omnium. |
| `Comments` | array | Comments on the count |
| `CountSessions` | array | The [count sessions](count-sessions.md) of the count. `null` when nobody started a session, and empty when every session was deleted. See [Count session](inventory-counts-api.md#count-session). |
| `Created` | datetime | When the count was created |
| `Modified` | datetime | When the count was last changed |

### Count session

| Field | Type | Description |
| --- | --- | --- |
| `Id` | string | ID of the session, a short code that is unique within the count |
| `Name` | string | Name the employee gave the session, such as "Aisle 4". Optional. |
| `UserId` | string | ID of the user who started the session |
| `UserName` | string | Name of the user who started the session |
| `Created` | datetime | When the session was started |

## Inventory count line model

| Field | Type | Description |
| --- | --- | --- |
| `InventoryCountId` | string | ID of the inventory count the line belongs to |
| `SkuId` | string | SKU ID of the counted product variant |
| `Ean` | string | EAN of the product variant |
| `ProductId` | string | ID of the product the variant belongs to |
| `ProductName` | string | Name of the product |
| `SupplierSkuId` | string | Supplier SKU ID of the product variant |
| `WarehouseCode` | string | Code of the warehouse that is counted |
| `Location` | string | Location of the product in the warehouse |
| `MainImageUrl` | string | Main image URL of the product |
| `CountedQuantity` | decimal | Quantity counted for the SKU. On a line with `Counts`, the sum of its counts. |
| `OriginalQuantity` | decimal | Inventory of the SKU in the warehouse when the line was added to the count |
| `ReservedQuantity` | decimal | Reserved inventory of the SKU in the warehouse when the line was added. Can be `null`. |
| `CurrentQuantity` | decimal | Inventory of the SKU in the warehouse now. Only set on lines returned by the line search. |
| `Deviation` | decimal | `CountedQuantity` minus `OriginalQuantity` |
| `IsCounted` | bool | `true` when a counted quantity is registered on the line |
| `IsApplied` | bool | `true` when the line has been applied to the inventory |
| `AppliedDate` | datetime | When the line was applied. `null` until the line is applied. |
| `Counts` | array | One entry per count session that counted the SKU, and one without a session for the quantity counted outside a session. `null` on a line that never had a session count. See [Line count](inventory-counts-api.md#line-count). |
| `Created` | datetime | When the line was created |
| `Modified` | datetime | When the line was last changed |

### Line count

| Field | Type | Description |
| --- | --- | --- |
| `CountSessionId` | string | ID of the count session, or `null` for the quantity counted without a session |
| `CountSessionName` | string | Name of the count session |
| `UserId` | string | ID of the user who started the count session |
| `UserName` | string | Name of the user who started the count session |
| `CountedQuantity` | decimal | Quantity the session counted |
| `ScannedQuantity` | decimal | Quantity the session scanned with RFID |
| `Created` | datetime | When the session first counted the SKU |
| `Modified` | datetime | When the session last saved its count of the SKU |

## Create an inventory count

Post the warehouse to count, a name and optionally the first lines. The count is created open. Each line is added with the current inventory of the warehouse as its original quantity. A SKU that does not exist is rejected with `400` before the count is created.

```
POST /api/InventoryCounts
Content-Type: application/json
```

```json
{
  "warehouseCode": "OSLO",
  "name": "Year-end count 2026",
  "externalReference": "POS-STOCKTAKE-20261231",
  "items": [
    { "skuId": "SW-1001-M", "countedQuantity": 12 },
    { "skuId": "SW-1001-L" }
  ]
}
```

| Field | Type | Description |
| --- | --- | --- |
| `WarehouseCode` | string | Code of the warehouse to count. Required. |
| `Name` | string | Name of the inventory count |
| `ExternalReference` | string | ID of the count in the system it is imported from. Use it to find the count again on a later import. |
| `Items` | array | Lines to add, at most 1000. Each has a required `skuId` and an optional `countedQuantity`. A line without `countedQuantity` is added as not counted. |

## Set counted quantities

Send one entry per SKU to `PUT /api/InventoryCounts/{inventoryCountId}/Items`, at most 1000 per request. A SKU that is not in the count is added with the current inventory of the warehouse as its original quantity. A SKU that already is in the count gets the given counted quantity. If the same SKU is given more than once, the last entry wins. A SKU that does not exist rejects the whole request with `400` before anything is saved, and a completed count is rejected with `409`.

```
PUT /api/InventoryCounts/IC-1042/Items
Content-Type: application/json
```

```json
[
  { "skuId": "SW-1001-M", "countedQuantity": 14 },
  { "skuId": "SW-1001-XL", "countedQuantity": 0 }
]
```

The response holds the saved lines. The example leaves out some fields of each line:

```json
{
  "totalHits": 2,
  "result": [
    {
      "inventoryCountId": "IC-1042",
      "skuId": "SW-1001-M",
      "productName": "Wool sweater, round neck",
      "warehouseCode": "OSLO",
      "countedQuantity": 14,
      "originalQuantity": 12,
      "deviation": 2,
      "isCounted": true,
      "isApplied": false,
      "counts": null,
      "created": "2026-12-02T08:14:00Z",
      "modified": "2026-12-02T09:30:00Z"
    },
    {
      "inventoryCountId": "IC-1042",
      "skuId": "SW-1001-XL",
      "productName": "Wool sweater, round neck",
      "warehouseCode": "OSLO",
      "countedQuantity": 0,
      "originalQuantity": 4,
      "deviation": -4,
      "isCounted": true,
      "isApplied": false,
      "counts": null,
      "created": "2026-12-02T09:30:00Z",
      "modified": "2026-12-02T09:30:00Z"
    }
  ]
}
```

A counted quantity you set on a line that was applied while the count stayed open is applied again when you complete the count.

### Lines counted in count sessions

`countedQuantity` is always the total for the line. On a line that holds counts from [count sessions](count-sessions.md), Omnium keeps every session's count and puts the difference between your total and the sum of the counts into the count without a session. The line then shows your total, and the count without a session can be negative.

For example, a line where session `K7M2QX` counted 8 and you set the counted quantity to 10:

```json
{
  "skuId": "SW-1001-M",
  "countedQuantity": 10,
  "isCounted": true,
  "counts": [
    {
      "countSessionId": "K7M2QX",
      "countSessionName": "Back room",
      "userId": "kari.berg@example.com",
      "userName": "Kari Berg",
      "countedQuantity": 8,
      "scannedQuantity": 0,
      "created": "2026-12-02T13:05:00Z",
      "modified": "2026-12-02T14:32:00Z"
    },
    {
      "countSessionId": null,
      "countSessionName": null,
      "userId": null,
      "userName": null,
      "countedQuantity": 2,
      "scannedQuantity": 0,
      "created": "2026-12-02T15:10:00Z",
      "modified": "2026-12-02T15:10:00Z"
    }
  ]
}
```

## Search the lines of a count

`POST /api/InventoryCounts/{inventoryCountId}/Items/Search` returns the lines of one count, with the current inventory of each SKU in the counted warehouse in `currentQuantity`. Without a body, the first 100 lines are returned.

| Field | Type | Description |
| --- | --- | --- |
| `Take` | int | Page size, at most 1000. Left out, a page holds 100 lines. |
| `Page` | int | Page number, starting from 1 |
| `SearchText` | string | Free text matched against the SKU ID, the EAN and the product name |
| `SortOrder` | string | `SkuAscending`, `SkuDescending`, `ModifiedAscending`, `ModifiedDescending`, `CountedAscending`, `CountedDescending`, `DeviationAscending`, `DeviationDescending`, `IsCountedAscending`, `IsCountedDescending`, `InventoryAscending` or `InventoryDescending` |

## Search inventory counts

`POST /api/InventoryCounts/Search` returns counts with paging.

| Field | Type | Description |
| --- | --- | --- |
| `Take` | int | Page size, at most 1000. Left out, a page holds 100 counts. |
| `Page` | int | Page number, starting from 1 |
| `WarehouseCodes` | array | Only counts of these warehouses |
| `CreatedFrom` | datetime | Only counts created at or after this date |
| `CreatedTo` | datetime | Only counts created at or before this date |
| `SortOrder` | string | `IdAscending`, `IdDescending`, `CreatedAscending`, `CreatedDescending`, `UserAscending` or `UserDescending`. Left out, the newest count comes first. |

## Complete an inventory count

`POST /api/InventoryCounts/{inventoryCountId}/Complete` applies every line that is not applied yet: the difference between its counted quantity and the inventory of the SKU in the warehouse is booked as an inventory transaction. On a line with counts from count sessions, the counted quantity is the sum of the counts. The count is marked completed when a line changed the inventory. A count whose lines all match the inventory stays open, but its lines are applied, so completing it again does nothing.

A line that is not counted is applied with a counted quantity of 0. Remove the lines you did not count before you complete the count.

The endpoint answers `409` when the count is already completed, and while a count session of the count is being deleted or the count is being completed by another request. Try again when that has finished.

## Remove a line or a count

`DELETE /api/InventoryCounts/{inventoryCountId}/Items/{skuId}` removes one line, with all its counts. It answers `404` when the SKU is not in the count and `409` when the count is completed.

`DELETE /api/InventoryCounts/{inventoryCountId}` deletes the count and all its lines.

For the full interactive API reference, see the [swagger documentation](../../api/endpoints/products/inventory-counts.md).

## Related pages

*   [Count sessions](count-sessions.md)
*   [Inventory API reference](inventory-api.md)
*   [Sitoo inventory](../plugins/POS/Sitoo/Inventory.md)
