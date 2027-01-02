# Product Lists API

Source: https://docs.omnium.no/docs/Product/product-lists/api-reference

> Create product lists, add, change and remove their items, and read them through the public API.

The Product Lists API creates [product lists](../product-lists.md), fills them with items and reads them. Each item is a variant (SKU) or a whole product, with a quantity and an optional comment.

**Authentication:** All endpoints require authentication. Read operations require `ProductRead` access; write operations require `ProductAdmin` access.

## Endpoints

| Method | Endpoint | Description |
| --- | --- | --- |
| `POST` | `/api/ProductLists/Search` | Search product lists |
| `GET` | `/api/ProductLists/{productListId}` | Get a product list |
| `POST` | `/api/ProductLists` | Create a product list |
| `PATCH` | `/api/ProductLists/{productListId}` | Change the header fields or the status of a list |
| `DELETE` | `/api/ProductLists/{productListId}` | Delete a list and all its items |
| `POST` | `/api/ProductLists/{productListId}/Items/Search` | Search the items of a list |
| `GET` | `/api/ProductLists/Items/Scroll/{scrollId}` | Read the next items of an item search with scroll |
| `PUT` | `/api/ProductLists/{productListId}/Items` | Add items or set their quantity, at most 1,000 per request |
| `POST` | `/api/ProductLists/{productListId}/Items/Remove` | Remove items, at most 1,000 per request |

## Product list

| Field | Type | Description |
| --- | --- | --- |
| `id` | string | Set by Omnium when the list is created |
| `name` | string | Required, at most 200 characters |
| `description` | string | Free text |
| `listTypeId` | string | ID of a list type in the product settings (`productSettings.productListTypes`). Left out, the list has the built-in type Standard, which deletes it 200 days after its last change |
| `status` | string | `Open`, `Locked`, `Done` or `Archived`. Items can only be changed while the list is `Open` |
| `storeIds` | array | The stores the list is for. Empty for a central list |
| `marketIds` | array | The markets the list is for |
| `tags` | array | Free tags |
| `assignedTo` | string | The user who works on the list |
| `isPermanent` | bool | Keeps the list whatever its list type |
| `expiresAt` | datetime | When the list is deleted. Null when the list is permanent or its type has 0 days. Read-only |
| `itemCount` | int | Number of items. Read-only |
| `totalQuantity` | decimal | Sum of the quantities. Read-only |
| `sources` | array | Where the items came from. See [Sources](api-reference.md#sources). Read-only |
| `properties` | array | Key-value pairs for your own data. The Omnium UI does not show them |
| `created`, `createdBy`, `modified`, `modifiedBy` |  | Set by Omnium. Read-only |

### Sources

A source is where items came from. Each item and each list lists its sources.

| Field | Type | Description |
| --- | --- | --- |
| `type` | string | `Manual`, `Search`, `Scan`, `Order`, `PurchaseOrder`, `Delivery`, `Import`, `Api`, `ProductList`, `Template` or `Assistant`. Items added through this API have the type `Api` |
| `id` | string | ID of the document, for example the order number. Empty for `Manual`, `Search` and `Api` |
| `label` | string | The text the Omnium UI shows for the source. On the list only |
| `added`, `addedBy` |  | When and by whom the source was first added. On the list only |
| `itemCount` | int | Items the source added. On the list only |
| `quantity` | decimal | Quantity the source added |

## Search lists

```
POST /api/ProductLists/Search
Content-Type: application/json

{
  "searchText": "price labels",
  "statuses": ["Open"],
  "storeIds": ["oslo-city"],
  "sortOrder": "ModifiedDescending",
  "page": 1,
  "take": 50
}
```

| Field | Type | Description |
| --- | --- | --- |
| `searchText` | string | Searches the name, the description and the tags |
| `statuses` | array | Statuses to include |
| `listTypeIds` | array | List types to include |
| `storeIds` | array | Stores to include |
| `tags` | array | Tags to include |
| `assignedTo` | string | Lists assigned to this user |
| `ids` | array | List IDs to include |
| `sortOrder` | string | `ModifiedDescending` (default), `ModifiedAscending`, `NameAscending`, `NameDescending`, `ExpiresAtAscending` or `ExpiresAtDescending` |
| `page` | int | Page number, from 1 |
| `take` | int | Lists per page, at most 1,000. Default 50 |

Without a body, the first 50 lists are returned. The response has `totalHits` and `result`.

## Create a list

```
POST /api/ProductLists
Content-Type: application/json

{
  "name": "Price labels week 51",
  "listTypeId": "labels",
  "storeIds": ["oslo-city"],
  "tags": ["labels"],
  "properties": [
    { "key": "ErpReference", "value": "PL-20451" }
  ]
}
```

The list is created `Open`, with a new ID and no items. The response is the new list. The status, the counters, the sources and the dates in the request are not used.

## Change a list

`PATCH` changes only the fields in the request. Fields that are left out keep their values.

```
PATCH /api/ProductLists/{productListId}
Content-Type: application/json

{
  "status": "Done",
  "tags": ["labels", "printed"],
  "fieldsToForceNull": ["assignedTo"]
}
```

| Field | Type | Description |
| --- | --- | --- |
| `name`, `description`, `listTypeId`, `storeIds`, `marketIds`, `tags`, `assignedTo`, `isPermanent` |  | As on the list |
| `status` | string | The new status. The status can be changed on a list of any status |
| `properties` | array | Properties to add or change |
| `keepExistingProperties` | bool | True keeps the properties that are not in the request. False replaces all properties |
| `fieldsToForceNull` | array | Fields to clear: `description`, `listTypeId`, `storeIds`, `marketIds`, `tags`, `assignedTo` or `properties` |

The response tells whether the list changed:

```json
{
  "totalCount": 1,
  "updatedCount": 1,
  "unchangedCount": 0,
  "notFoundCount": 0,
  "errorCount": 0
}
```

## Add items or set their quantity

```
PUT /api/ProductLists/{productListId}/Items
Content-Type: application/json

[
  { "skuId": "1002345-blue-m", "quantity": 2, "mode": "Add" },
  { "gtin": "7040123456789", "quantity": 5, "mode": "Set" },
  { "productId": "1002346", "quantity": 1, "comment": "Shelf 4" }
]
```

| Field | Type | Description |
| --- | --- | --- |
| `skuId` | string | SKU ID of a variant |
| `gtin` | string | GTIN of a variant. Used when `skuId` is empty |
| `productId` | string | Product ID. Used when `skuId` and `gtin` are empty. Adds the whole product, or its own SKU when the product has no variants |
| `quantity` | decimal | The quantity. Optional |
| `comment` | string | Optional, at most 1,000 characters |
| `mode` | string | `Add` (default) adds the quantity to the item. `Set` gives the item the quantity |

An item that is not in the list is added with the quantity in both modes, with `Api` as its source. Codes that give no product are returned in `notFound`, and the other items are still saved.

```json
{
  "added": 1,
  "merged": 1,
  "changed": 1,
  "removed": 0,
  "notFound": []
}
```

`merged` counts the items that were in the list already and got the quantity added.

## Remove items

```
POST /api/ProductLists/{productListId}/Items/Remove
Content-Type: application/json

[
  { "skuId": "1002345-blue-m" },
  { "productId": "1002346" }
]
```

Name each item as it is in the list: by its `skuId`, or by its `productId` for an item that is a whole product. Items that are not in the list are returned in `notFound`.

## Read items

```
POST /api/ProductLists/{productListId}/Items/Search
Content-Type: application/json

{
  "searchText": "jacket",
  "sources": ["Order:100234"],
  "page": 1,
  "take": 100
}
```

| Field | Type | Description |
| --- | --- | --- |
| `searchText` | string | Searches the product name, and finds the exact product ID, SKU ID or GTIN |
| `sources` | array | Only items from these sources, as `type` or `type:id`, for example `Api` or `Order:100234` |
| `page` | int | Page number, from 1 |
| `take` | int | Items per page, at most 1,000. Default 100 |
| `scroll` | bool | Returns the first 1,000 items with a `scrollId`. `page` and `take` are not used |

```json
{
  "totalHits": 1,
  "result": [
    {
      "productListId": "6f1c2a9e4b7d4c0e9a51f3d2b8c7e610",
      "productId": "1002345",
      "skuId": "1002345-blue-m",
      "gtin": "7040123456772",
      "productName": "Rain jacket",
      "brand": "Nordkyst",
      "quantity": 2,
      "comment": null,
      "sources": [
        { "type": "Api", "id": null, "quantity": 2 }
      ],
      "added": "2026-12-11T09:14:02Z",
      "addedBy": "ERP integration",
      "modified": "2026-12-11T09:14:02Z",
      "modifiedBy": "ERP integration"
    }
  ]
}
```

### Read all items of a large list

A list can hold up to 50,000 items. To read them all, send `"scroll": true` to Items/Search, and then read the next items with the `scrollId` of each response until no `scrollId` is returned:

```
GET /api/ProductLists/Items/Scroll/{scrollId}
```

A scroll that has expired returns `404`. Start a new search.

## Errors

| Status | When |
| --- | --- |
| `400` | The request is not valid, for example no name, a list type that is not in the settings, more than 1,000 items in one request, or a list that would get more than 50,000 items |
| `404` | The list does not exist |
| `409` | The list is not `Open`, so its items cannot be changed |

For the full interactive API reference, see the [swagger documentation](https://api.omnium.no/documentation/index.html).
