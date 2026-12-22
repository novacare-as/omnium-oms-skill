# Channel Engine

Source: https://docs.omnium.no/docs/plugins/Marketplace/ChannelEngine

> Connect Omnium to Channel Engine to import marketplace orders and export shipments, cancelations, returns, products, prices and stock.

## What is Channel Engine?

**Channel Engine** is a marketplace integration platform. Orders from the marketplaces you sell on (Amazon, bol and others) are collected in your Channel Engine account, and products, prices and stock are sent the other way. The Omnium connector uses the Channel Engine Merchant API.

The connector covers these flows:

*   **Order import** — new orders are fetched from Channel Engine in two passes: the orders Omnium fulfils, and the orders the marketplace fulfils from its own warehouse. Each imported order is acknowledged in Channel Engine.
*   **Shipment and cancelation export** — shipments and cancelations are posted to Channel Engine from the [Export Order](../../Order/workflow-steps/export/export-order.md) workflow step.
*   **Cancel requests and enforced cancelations** — cancel requests from the customer and cancelations made by the marketplace are read from Channel Engine and applied to the Omnium order.
*   **Returns** — returns the marketplace announces are created in Omnium, and returns are reported back to Channel Engine from the [Export Order](../../Order/Returns/return-workflow-steps/export/export-order.md) return workflow step.
*   **Product, price and stock export** — products, prices and stock are sent to Channel Engine, both as delta syncs of what changed and as full syncs of everything.

To import only the orders the marketplace fulfils as a first test, follow [Getting started with Channel Engine](ChannelEngine/getting-started.md).

Each capability has its own page:

*   [Order import](ChannelEngine/order-import.md) — the two import passes, market mapping, marketplace-fulfilled orders and what shows on an order.
*   [Shipments and cancelations](ChannelEngine/shipments-and-cancelations.md) — posting shipments and cancelations, cancel requests and enforced cancelations.
*   [Returns](ChannelEngine/returns.md) — returns from the marketplace and returns reported to Channel Engine.
*   [Product export](ChannelEngine/products.md), [price export](ChannelEngine/prices.md) and [stock export](ChannelEngine/stock.md).

The connector properties and the scheduled tasks are on this page.

* * *

## Setup in Omnium

### Connector

Add a connector under **Configuration → Settings → Integrations → Connectors**. See [Connectors](../../Integrations/connectors.md) for how the connector editor works.

| Field | Description |
| --- | --- |
| **Name** | `channelengine` (matched case-insensitively) |
| **Host** | The base URL of your Channel Engine account API, for example `https://YOUR_ACCOUNT.channelengine.net/api` |
| **Implementations** | The parts of the connector to turn on. See [Implementations](ChannelEngine.md#implementations) |
| **Connector ID** | Required when the tenant has more than one Channel Engine connector, for example one per Channel Engine account. See [Several connectors](ChannelEngine.md#several-connectors) |

Create an API key in Channel Engine. It is sent as the `X-CE-KEY` header on every request. Add it as the connector property `ApiKey`. If the property is not set, the token on the connector's **Authentication** tab is used.

```json
{
    "name": "channelengine",
    "host": "https://YOUR_ACCOUNT.channelengine.net/api",
    "implementations": [
        "IOrderImporter"
    ],
    "properties": [
        {
            "key": "ApiKey",
            "value": "YOUR_API_KEY"
        },
        {
            "key": "1234",
            "keyGroup": "ChannelEngineMarketMappingByChannelId",
            "value": "NO"
        }
    ]
}
```

In the example, the row in the `ChannelEngineMarketMappingByChannelId` key group maps the Channel Engine channel with id `1234` to the Omnium market `NO`. See [Market mapping](ChannelEngine/order-import.md#market-mapping).

### Implementations

**Implementations** decides which scheduled and automatic parts of the connector are on. Add only the ones you use.

Shipment, cancelation and return export need no implementation. They run from the [Export Order](../../Order/workflow-steps/export/export-order.md) workflow step and the [Export Order](../../Order/Returns/return-workflow-steps/export/export-order.md) return workflow step, which find the connector by the `Connector` name `channelengine`. When the tenant has several Channel Engine connectors, also set `ConnectorId` on the workflow step.

| Implementation | Turns on |
| --- | --- |
| `IOrderImporter` | Order import, including the cancel request, enforced cancelation and return polls that run at the end of every import |
| `IProductExporter` | Product export. A product's price is sent with it, so this also turns on price export |
| `IPriceListExporter` | Price export when a price list is activated or deactivated, without product export |
| `IInventoryExporter` | Stock export |

### Several connectors

A tenant can have several Channel Engine connectors, for example one per Channel Engine account. Give each a unique **Connector ID**. Omnium stamps an imported order with the id of the connector that imported it and uses that connector for everything that follows on the order: shipments, cancelations and returns. An order that was imported before the connector id was stamped belongs to the connector only when the tenant has one Channel Engine connector.

* * *

## Connector properties

Properties are set on the connector's **Properties** tab. A boolean property is on when its value is `true`, in any casing. A property that is empty counts as not set.

| Property | Type | Default | Description |
| --- | --- | --- | --- |
| `ApiKey` | string | — | Channel Engine API key. Falls back to the token on the **Authentication** tab |
| `OrderPrimaryStore` | string | Primary store of the market | Id of the Omnium store that imported orders are placed in. When empty, the market's primary store is used, then its default warehouse |
| `ImportOmniumOrders` | bool | `true` | Import the orders Omnium fulfils: the new orders in Channel Engine's new-orders queue. Set to `false` to import only the orders the marketplace fulfils |
| `ExcludeMarketplaceFulfilledLines` | bool | `false` | On the orders Omnium fulfils, leave out the lines the marketplace fulfils itself. An order where every line is left out is skipped |
| `ImportMarketplaceFulfilledOrders` | bool | `false` | Import the orders the marketplace fulfils entirely, with all their lines, as a record in Omnium. See [Marketplace-fulfilled orders](ChannelEngine/order-import.md#marketplace-fulfilled-orders) |
| `MarketplaceFulfilledOrderType` | string | `Online` | Name of the Omnium order type that marketplace-fulfilled orders are imported as |
| `MarketplaceFulfilledOrderStatus` | string | First status of the order type | Name of the order status that marketplace-fulfilled orders are imported in |
| `AcknowledgeSkippedOrders` | bool | `true` | Acknowledge orders that are skipped because none of their lines are Omnium's to fulfil, so Channel Engine stops returning them. Set to `false` to leave them in Channel Engine for manual review |
| `ImportTestOrders` | bool | `false` | Import orders that Channel Engine flags as test orders. They are skipped and not acknowledged otherwise |
| `MaxOrdersPerImport` | int | No limit | The most orders one import run imports, across both passes. The rest stay in Channel Engine for the next run, so it limits each run, not the total. A value that is not a positive whole number means no limit |
| `UseChannelCurrency` | bool | `true` | Use the currency the customer paid in, with the original amounts, instead of the currency of the Channel Engine account. When `false`, the order gets the currency of its market |
| `ShippingMethodMappingKey` | string | `ChannelEngineShippingMethod` | Key of the property on the market's shipment options that maps a Channel Engine shipping method. See [Shipping method mapping](ChannelEngine/order-import.md#shipping-method-mapping) |
| `ReturnStatus` | string | First return status | Name of the return status that returns from the marketplace are created in |
| `ExportMarketId` | string | — | Id of the Omnium market whose products, content language and prices are exported. Required for product, price and stock export |
| `ZeroStockOfRemovedProducts` | bool | `false` | Set the stock to 0 in Channel Engine for products a full product sync finds Omnium no longer exports. See [Product export](ChannelEngine/products.md) |
| `UseStockLocations` | bool | `false` | Export stock per Channel Engine stock location. Requires the Channel Engine "advanced order management" add-on. See [Stock export](ChannelEngine/stock.md) |

Mapping tables are connector properties that use the **Key Group** field. Each row of a table has a **Key Group** that names the table, a **Key** and a **Value**.

| Key group | Key | Value |
| --- | --- | --- |
| `ChannelEngineMarketMappingByChannelId` | Channel Engine channel id | Omnium market id |
| `ChannelEngineMarketMappingByChannelName` | Channel Engine channel name | Omnium market id |
| `ChannelEngineMarketMappingByCountry` | Shipping country ISO code | Omnium market id |
| `ChannelEnginePriceFieldByMarket` | Omnium market id | Channel Engine custom field key |
| `ChannelEngineStockLocationByWarehouse` | Omnium warehouse id | Channel Engine stock location id |

Key groups and keys are matched case-insensitively. When several rows have the same key, the first one is used.

* * *

## Scheduled tasks

Product, price and stock sync are scheduled tasks. Add them under **Configuration → Settings → Integrations → Scheduled tasks**, in the same way as the order import task. A task only does something when the matching implementation is turned on in the connector.

| Task | Needs | What it does |
| --- | --- | --- |
| `ChannelEngineOrderImportScheduledTask` | `IOrderImporter` | Imports orders, then applies cancel requests, enforced cancelations and returns. See [Order import](ChannelEngine/order-import.md) |
| `ChannelEngineProductDeltaSyncScheduledTask` | `IProductExporter` | Sends the products that changed since the last successful run |
| `ChannelEngineProductFullSyncScheduledTask` | `IProductExporter` | Sends all products in the export market |
| `ChannelEnginePriceDeltaSyncScheduledTask` | `IProductExporter` or `IPriceListExporter` | Sends the prices that changed since the last successful run |
| `ChannelEnginePriceFullSyncScheduledTask` | `IProductExporter` or `IPriceListExporter` | Sends the prices of all products in the export market, including the prices of the [price field table](ChannelEngine/prices.md) |
| `ChannelEngineStockDeltaSyncScheduledTask` | `IInventoryExporter` | Sends the stock that changed since the last successful run |
| `ChannelEngineStockFullSyncScheduledTask` | `IInventoryExporter` | Sends the stock of all products |

```json
[
    { "ImplementationType": "ChannelEngineProductFullSyncScheduledTask", "Schedule": "0 2 * * *" },
    { "ImplementationType": "ChannelEngineProductDeltaSyncScheduledTask", "Schedule": "*/10 * * * *" }
]
```

### Delta and full sync

*   A **delta sync** builds what changed in Omnium since its last successful run, compares it with what was last sent, and sends the differences. What Channel Engine already has is not sent again. A run starts 2 minutes before the last run started, so a change indexed just after that moment is not missed.
*   A **full sync** sends everything in scope, whatever was sent before, and rebuilds the record of what was sent.

The first delta run has no previous run and finds nothing. Run the full sync once when you turn on an export. A delta sync reads at most the last 24 hours. If the last successful run is older, the task result ends with `Only the last 24 hours were read, as the last successful run is older. Run the full sync to catch up on older changes.` and the run is reported with warnings. Run the full sync to catch up.

### Reading the task result

The result of each run is shown with the task under **Configuration → Settings → Integrations → Scheduled tasks**.

| Task | Result |
| --- | --- |
| Order import | `Fetched 12, imported 10, already in Omnium 1, skipped without own lines 0, skipped unmapped market 1, acknowledge failures 0` |
| Delta sync | `connector: 8 changed, 5 sent, 3 already up to date in 00:00:04` |
| Full sync | `connector: 120 of 120 sent in 00:00:31` |

The result adds `rejected` for items Channel Engine did not take. They are sent again when they next change, or on a full sync. It adds `no longer exported` for products that were dropped from the export. A run that has rejected items, skipped items that need action or other problems is reported with warnings. A connector that cannot sync is named in the result with the reason, for example `the export market is not set or does not exist`, `no url or API key`, or `stock locations are switched on but no warehouse is mapped to a ChannelEngine stock location`.

On a full stock sync that finds no stock, the result names the warehouses that were searched. Check that the warehouses in the mapping use the exact warehouse ids.

* * *

## Troubleshooting

| Symptom | Cause |
| --- | --- |
| `skipped unmapped market` is above 0 | No market mapping row matches the order, the market in the row does not exist, or the market has no order number options for the order type. The orders are not acknowledged and are imported on a later run once this is fixed |
| `skipped without own lines` is above 0 | Every line of the order is fulfilled by the marketplace and the order is not imported as a marketplace-fulfilled order. See `ExcludeMarketplaceFulfilledLines` and `ImportMarketplaceFulfilledOrders` |
| `acknowledge failures` is above 0 | The order was saved but Channel Engine did not accept the acknowledgement. It is retried on the next run |
| `failed to map` is above 0 | An order could not be mapped to an Omnium order. It is not acknowledged and is tried again on the next run |
| `stopped at order limit` | The run reached `MaxOrdersPerImport`. The remaining orders are imported on the next run |
| `stopped at fetch limit` | The run read 100 pages and more orders are waiting. The next run reads the rest |
| A test order is not imported | The order is flagged as a test order in Channel Engine. Set `ImportTestOrders` to `true` |
| Marketplace-fulfilled orders arrive as `Online` | `MarketplaceFulfilledOrderType` is not the name of an order type in the tenant |
| Marketplace-fulfilled orders arrive in the first status | `MarketplaceFulfilledOrderStatus` is not the name of a status of the order type |
| The shipment step reports that the order was not imported from Channel Engine | The order has no `ChannelEngineOrderId` external id |
| The step reports that the connector is not configured any more | The order was imported by a connector with a Connector ID that no longer exists |
| The step reports that the connector has no Host or ApiKey configured | Set both on the connector |
