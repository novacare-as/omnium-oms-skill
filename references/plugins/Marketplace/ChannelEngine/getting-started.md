# Getting started with Channel Engine

Source: https://docs.omnium.no/docs/plugins/Marketplace/ChannelEngine/getting-started

> Import marketplace-fulfilled orders from Channel Engine into Omnium for bookkeeping and reports.

This guide sets up the [Channel Engine connector](../ChannelEngine.md) for a first test: **import only the orders the marketplace fulfils**. These are orders the marketplace ships from its own warehouse, such as Amazon FBA or bol LVB. They are in Omnium for bookkeeping and reports only. The marketplace handles shipping, payment and returns.

The orders are imported into an order type of their own, straight into the status `Completed`. Product, price and stock export stay off.

## 1\. Before you start

You need:

*   A Channel Engine account with an API key. Create an API key in Channel Engine.
*   The base URL of the account API, in the form `https://YOUR_ACCOUNT.channelengine.net/api`.
*   The Channel Engine channel ids, channel names or countries of the orders you want to import. You use one of them in step 3 to map each order to an Omnium market.
*   An Omnium market for the orders, with a primary store or a warehouse. An imported order needs a store.

Use a Channel Engine **test or sandbox account** for the first test. Every order the import saves is acknowledged in Channel Engine, which removes it from Channel Engine's queue of new orders, and Omnium cannot undo this. Orders that Channel Engine flags as test orders are skipped unless you set `ImportTestOrders` to `true`.

The import of marketplace-fulfilled orders reads every order that the marketplace fulfils and that is not acknowledged in Channel Engine. It has no date limit. On an account with order history, the first runs import the whole backlog of unacknowledged orders. Each imported order gets an Omnium order number and is acknowledged in Channel Engine. `MaxOrdersPerImport` limits each run, not the total, so the backlog is still imported over the following runs.

## 2\. Create an order type for marketplace orders

Create an order type for the marketplace orders, for example `Marketplace`, with one status, `Completed`. Orders are imported straight into `Completed` because the marketplace handles fulfilment, payment and returns. The order is in Omnium only for bookkeeping and reports.

Create the order type under **Configuration → Order Types**. See [Order types](../../../Order/order-config.md#order-types) for the full model. The setup below follows the [simple order type](../../../Order/order-config.md#samples) in that page:

```json
{
  "Name": "Marketplace",
  "EnableEdit": false,
  "EnableCreateFromCart": false,
  "OrderStatuses": [
    {
      "Name": "Completed",
      "DisplayName": "Completed",
      "IsMainFilter": true,
      "IsDeliveredStatus": true,
      "Order": 1,
      "WorkflowSteps": []
    }
  ]
}
```

*   The order type needs no workflow steps for shipping, allocation or warehouse export. Leave `WorkflowSteps` empty.
*   `IsDeliveredStatus` tells Omnium to count orders in the status as delivered to the customer. Orders in a delivered status are left out when Omnium recalculates reserved inventory.
*   The name and the status name are what you enter in step 3. They are matched case-insensitively.
*   The status is a setting on the connector, `MarketplaceFulfilledOrderStatus`, because the statuses marketplaces report differ. If you later need another status, add it to the order type and change the setting. Orders that are already imported keep their status.

### What happens when an order is imported into `Completed`

When an order is saved, Omnium runs the workflow steps of the status the order is in. The order is saved in `Completed`, so only the workflow steps of `Completed` run. With no workflow steps on the status, the workflow result in the order's event log shows `No workflow steps`. Shipping, allocation, notification and export are workflow steps, so none of them runs for the order. If you add workflow steps to `Completed` later, they run for every imported order.

The order is imported with one shipment in the same status, and a payment that is already authorized and captured, since the marketplace has collected the payment.

### Order numbers

The order gets its number from the number options of the order type. Set **Number options** on the order type to a number option, or leave it empty to use the tenant's `OrderNumberOptions`. The order is skipped when the market has no number options for the order type. See [Order number generation](../../../Order/order-config.md#order-number-generation).

## 3\. Add the Channel Engine connector

Add a connector under **Configuration → Settings → Integrations → Connectors**. See [Connectors](../../../Integrations/connectors.md) for how the editor works.

| Field | Value |
| --- | --- |
| **Name** | `channelengine` |
| **Host** | `https://YOUR_ACCOUNT.channelengine.net/api` |
| **Implementations** | `IOrderImporter` only |

Add these properties on the **Properties** tab:

| Property | Value | Why |
| --- | --- | --- |
| `ApiKey` | Your Channel Engine API key | Authenticates every request |
| `ImportOmniumOrders` | `false` | Skips the orders Omnium fulfils. Without it, the import also reads Channel Engine's new-orders queue |
| `ImportMarketplaceFulfilledOrders` | `true` | Imports the orders the marketplace fulfils |
| `MarketplaceFulfilledOrderType` | `Marketplace` | The order type from step 2 |
| `MarketplaceFulfilledOrderStatus` | `Completed` | The status the orders are imported in |
| `ImportTestOrders` | `true` when your test orders are flagged as test orders | Orders that Channel Engine flags as test orders are skipped unless this is `true` |
| `MaxOrdersPerImport` | `10` (optional) | Limits each run, not the total. See the warning in step 1. The rest are imported on later runs |
| A market mapping row | See below | Decides which Omnium market each order gets |

The connector refuses to import without a market mapping. Add at least one row, with the key group, the key and the value:

| Key group | Key | Value |
| --- | --- | --- |
| `ChannelEngineMarketMappingByChannelId` | The Channel Engine channel id, for example `1234` | The Omnium market id, for example `NO` |
| `ChannelEngineMarketMappingByChannelName` | The channel name, for example `Amazon.de` | The Omnium market id |
| `ChannelEngineMarketMappingByCountry` | The shipping country ISO code, for example `DE` | The Omnium market id |

The tables are checked in this order and the first match wins. An order that no row matches is not imported. See [Market mapping](order-import.md#market-mapping).

Optionally set `OrderPrimaryStore` to the id of the store the orders are placed in. When it is empty, the primary store of the market is used, then its default warehouse.

```json
{
    "name": "channelengine",
    "host": "https://YOUR_ACCOUNT.channelengine.net/api",
    "implementations": [
        "IOrderImporter"
    ],
    "properties": [
        { "key": "ApiKey", "value": "YOUR_API_KEY" },
        { "key": "ImportOmniumOrders", "value": "false" },
        { "key": "ImportMarketplaceFulfilledOrders", "value": "true" },
        { "key": "MarketplaceFulfilledOrderType", "value": "Marketplace" },
        { "key": "MarketplaceFulfilledOrderStatus", "value": "Completed" },
        { "key": "ImportTestOrders", "value": "true" },
        { "key": "MaxOrdersPerImport", "value": "10" },
        { "key": "1234", "keyGroup": "ChannelEngineMarketMappingByChannelId", "value": "NO" }
    ]
}
```

Leave product, price and stock export off by not adding `IProductExporter`, `IPriceListExporter` or `IInventoryExporter` to **Implementations**. Save and publish the connector.

## 4\. Turn on the order import scheduled task

Add the scheduled task `ChannelEngineOrderImportScheduledTask` under **Configuration → Settings → Integrations → Scheduled tasks**. See [Scheduled tasks](../../../configuration/scheduled-tasks.md).

```json
{
    "ImplementationType": "ChannelEngineOrderImportScheduledTask",
    "Schedule": "*/5 * * * *"
}
```

The task runs on its schedule. When it has run, check:

1.  **The task result.** Open the task under **Configuration → Settings → Integrations → Scheduled tasks**. The result shows the counts of the run, for example `Fetched 3, imported 3, already in Omnium 0, skipped without own lines 0, skipped unmapped market 0, acknowledge failures 0`.
2.  **The orders.** Find the new orders in the `Marketplace` order type, in the status `Completed`. An order in the type `Online` means `MarketplaceFulfilledOrderType` does not match the name of an order type. An order in the first status of the order type means `MarketplaceFulfilledOrderStatus` does not match the name of a status. When the tenant processes orders through a queue, an order can show the status `Queued` for a moment before it reaches `Completed`. An order in the status `Faulted` failed in processing. Check its event log.
3.  **The Channel Engine ids.** The order's external ids show `ChannelEngineOrderId`, the Channel Engine order id, and `ChannelEngineChannelOrderNo`, the marketplace's own order number. The order properties show the channel, for example `ChannelEngineChannelName`. See [What shows on an order](order-import.md#what-shows-on-an-order).
4.  **The acknowledgement.** The event log of the order shows `Imported from ChannelEngine` and `Acknowledged in ChannelEngine as` followed by the Omnium order number. In Channel Engine, the order is no longer in the queue of unacknowledged orders and has the Omnium order number as its merchant order number.

### When orders are skipped

The counts in the task result tell you why an order was not imported.

| Count | What it means and what to do |
| --- | --- |
| `skipped unmapped market` | No market mapping row matches the order, the market in the row does not exist in Omnium, or the market has no order number options for the order type. Fix the mapping or the market. The orders are not acknowledged, so they are imported on the next run |
| `acknowledge failures` | The order is saved in Omnium but Channel Engine did not accept the acknowledgement. It is retried on the next run, and the order is not imported twice |
| `failed to map` | The order could not be mapped. It is not acknowledged and is tried again on the next run |
| `stopped at order limit` | The run reached `MaxOrdersPerImport`. The rest are imported on later runs |

A run that fails shows an error message in the task result. For example, `ChannelEngine connector has no market mapping configured` means no market mapping row has both a key and a value.

An order flagged as a test order in Channel Engine is not imported and not acknowledged, and none of the skip counts includes it. It is counted only in `Fetched`, so a run can show `Fetched 5, imported 0` with every skip count at 0. If that happens on a sandbox account, set `ImportTestOrders` to `true`.

An order that cannot be placed in a store is not saved and not acknowledged. Set `OrderPrimaryStore`, or give the market a primary store or a warehouse.

## 5\. Next steps

When the first test works, turn on more of the connector. See the [Channel Engine connector](../ChannelEngine.md) page for every setting.

*   **Orders Omnium fulfils.** Set `ImportOmniumOrders` back to `true` (or remove it). These orders are imported as `Online` orders, so configure the Online order type to ship them. Post shipments and cancelations back to Channel Engine with the [Export Order](../../../Order/workflow-steps/export/export-order.md) workflow step. See [Shipments and cancelations](shipments-and-cancelations.md).
*   **Cancelations and returns.** Add the [Export Order](../../../Order/workflow-steps/export/export-order.md) workflow step with `Connector` set to `channelengine`, and the matching return workflow step. See [Cancel requests and enforced cancelations](shipments-and-cancelations.md#cancel-requests-and-enforced-cancelations) and [Returns](returns.md).
*   **Products, prices and stock.** Set `ExportMarketId`, add `IProductExporter` and `IInventoryExporter` to **Implementations**, and turn on the product and stock sync tasks. Run the full sync once first. See [Product export](products.md), [price export](prices.md) and [stock export](stock.md), and [Delta and full sync](../ChannelEngine.md#delta-and-full-sync).
