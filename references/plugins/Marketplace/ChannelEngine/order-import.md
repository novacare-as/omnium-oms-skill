# Order import

Source: https://docs.omnium.no/docs/plugins/Marketplace/ChannelEngine/order-import

> Import marketplace orders from Channel Engine into Omnium, in two passes, orders Omnium fulfils and marketplace-fulfilled orders.

## Scheduled task

Orders are imported by the scheduled task `ChannelEngineOrderImportScheduledTask`. Add it under **Configuration → Settings → Integrations → Scheduled tasks**. See [Scheduled tasks](../../../configuration/scheduled-tasks.md) for how to add a task.

```json
{
    "ImplementationType": "ChannelEngineOrderImportScheduledTask",
    "Schedule": "*/5 * * * *"
}
```

The task runs for every Channel Engine connector that has `IOrderImporter` in **Implementations**. A connector that cannot import fails the run with one of these messages:

| Message | Cause |
| --- | --- |
| `ChannelEngine connector has no Host configured` | The **Host** field is empty |
| `ChannelEngine connector has no ApiKey property configured` | No `ApiKey` property and no token on the **Authentication** tab |
| `ChannelEngine connector has no market mapping configured` | None of the three [market mapping](order-import.md#market-mapping) tables has a row with a key and a value |
| `ChannelEngine connector imports neither the orders Omnium fulfils nor the orders the marketplace fulfils` | `ImportOmniumOrders` is `false` and `ImportMarketplaceFulfilledOrders` is not `true` |

## Two import passes

One run reads Channel Engine in up to two passes. The orders Omnium fulfils come first, so a long backlog of marketplace-fulfilled orders does not hold up the orders that have to be shipped.

| Pass | Turned on by | Reads | Imported as |
| --- | --- | --- | --- |
| Orders Omnium fulfils | `ImportOmniumOrders`, on by default | Orders with status `NEW` that are not acknowledged | Order type `Online`, in the first status of the order type |
| Marketplace-fulfilled orders | `ImportMarketplaceFulfilledOrders` | Orders the marketplace fulfils entirely (fulfillment type `ONLY_CHANNEL`) that are not acknowledged, whatever their status | The order type and status of `MarketplaceFulfilledOrderType` and `MarketplaceFulfilledOrderStatus` |

A run reads at most 100 pages of orders from Channel Engine per pass. If there are more orders waiting, the task result ends with `stopped at fetch limit` and the next run reads the rest.

## What happens to each order

For every order that Channel Engine returns, the import does this:

1.  Orders flagged as test orders are left out unless `ImportTestOrders` is `true`. They are not acknowledged.
2.  An order that already exists in Omnium is not imported again. It is acknowledged in Channel Engine if it was not.
3.  The order's market is resolved from the [market mapping](order-import.md#market-mapping). An order with no matching row is skipped and not acknowledged, so it is imported on a later run once the mapping is fixed.
4.  The order gets an order number from the number options of its order type. See [Order number generation](../../../Order/order-config.md#order-number-generation).
5.  The order is saved and handed to Omnium's order processing, as for any other order. The workflow steps of the status the order is imported in are executed. When the tenant processes orders through a queue, the order is saved as `Queued` and processed shortly after, so it can be acknowledged before its workflow has run.
6.  The order is acknowledged in Channel Engine with the Omnium order number as the merchant order number.

An order that is skipped because none of its lines are Omnium's to fulfil is acknowledged as `SKIPPED-` followed by the Channel Engine order id, unless `AcknowledgeSkippedOrders` is `false`. It is not acknowledged while `ImportMarketplaceFulfilledOrders` is on and the order has lines, as the marketplace-fulfilled pass imports it.

An order is only acknowledged after it is saved. If a run stops in between, the order is offered again on the next run and is not imported twice. If an order cannot be acknowledged, an error event is added to it and the acknowledgement is retried on the next run.

An order that is acknowledged in Channel Engine leaves the new-orders queue and cannot be un-acknowledged from Omnium. Use a Channel Engine test or sandbox account while you set the connector up.

## Market mapping

Channel Engine does not know your Omnium markets, so every order is mapped to a market by the mapping tables. The tables are checked in this order, and the first row that matches wins:

1.  `ChannelEngineMarketMappingByChannelId`: the Channel Engine channel id.
2.  `ChannelEngineMarketMappingByChannelName`: the channel name, then the global channel name.
3.  `ChannelEngineMarketMappingByCountry`: the ISO code of the shipping country, or the billing country when the order has no shipping country.

The mapping tables are the only source of an order's market. An order that no row matches is not imported.

| Key group | Key | Value |
| --- | --- | --- |
| `ChannelEngineMarketMappingByChannelId` | `1234` | `NO` |
| `ChannelEngineMarketMappingByChannelName` | `Amazon.de` | `DE` |
| `ChannelEngineMarketMappingByCountry` | `SE` | `SE` |

An order is also skipped, and left unacknowledged, when the market a row names does not exist in Omnium, or when the market has no order number options for the order type.

## Store and warehouse

Imported orders are placed in the store given by `OrderPrimaryStore`. When it is empty, the primary store of the market is used, and when the market has none, its default warehouse. The shipment of the order gets the market's default warehouse, then its primary warehouse, then the first warehouse of the market.

An order needs a store. If none of these resolves, the order is not saved and is not acknowledged.

## Marketplace-fulfilled orders

Marketplace-fulfilled orders are orders the marketplace ships from its own warehouse, for example Amazon FBA or bol LVB. Channel Engine creates them already shipped, so Omnium is not expected to ship them. With `ImportMarketplaceFulfilledOrders` they are imported with all their lines, as the record Omnium keeps of them for bookkeeping and reports.

To import them as a type of their own:

1.  Create an order type for them, see [Order types](../../../Order/order-config.md#order-types).
2.  Set `MarketplaceFulfilledOrderType` to the name of the order type, and `MarketplaceFulfilledOrderStatus` to the name of one of its statuses.
3.  To import only these orders, set `ImportOmniumOrders` to `false`.

The names are matched case-insensitively. If the order type does not exist in the tenant, the orders are imported as `Online`. If the order type has no status with the given name, the orders are imported in the first status of the order type. The names are not rejected, so check the order type and status on the first imported order.

The status is a setting because the statuses marketplaces report differ. Change `MarketplaceFulfilledOrderStatus` to import new orders in another status. Orders that are already imported keep their status.

For a step-by-step setup, see [Getting started with Channel Engine](getting-started.md).

## What the imported order contains

| Omnium field | Channel Engine source |
| --- | --- |
| Order number | Next number from the order type's number options |
| `orderType` | `Online`, or `MarketplaceFulfilledOrderType` for a marketplace-fulfilled order |
| `status` | First status of the order type, or `MarketplaceFulfilledOrderStatus` for a marketplace-fulfilled order |
| `salesChannel` | Channel name |
| `origin` | `ChannelEngine` |
| Customer order number | Channel order number |
| Created | Order date |
| Customer type | `B2B` for a business order, otherwise `B2C` |
| Billing currency | Currency the customer paid in, or the market currency when `UseChannelCurrency` is `false` |
| Order lines | One line per Channel Engine line. The line code is the merchant product number |
| Shipment | One shipment with the shipping address, shipping cost and shipping method |
| Payment | An authorization and a capture of the order total, both processed, with the payment method and payment reference from Channel Engine |

The marketplace has collected the payment before the order reaches Channel Engine, so the order is imported as authorized and captured.

## Shipping method mapping

Channel Engine's shipping method is translated to an Omnium shipping method through the market's shipment options. Add a property on the shipment option with the key `ChannelEngineShippingMethod`, or the key set in `ShippingMethodMappingKey`, and the Channel Engine shipping method as its value. The value is matched case-insensitively. When a shipment option matches, its shipping method name is set on the shipment. When none matches, the Channel Engine value is used as the shipping method name, so an unmapped method is visible on the order.

## What shows on an order

### External ids

| Key | Set on | Value |
| --- | --- | --- |
| `ChannelEngineOrderId` | Order | Channel Engine order id |
| `ChannelEngineChannelOrderNo` | Order | The marketplace's own order number |
| `ChannelEngineConnectorId` | Order | Connector ID of the connector that imported the order, when the connector has one |
| `ChannelEngineOrderLineId` | Order line | Channel Engine order line id |

### Order properties

An order property is only added when Channel Engine sends a value.

| Property | Description |
| --- | --- |
| `ChannelEngineChannelName` | Channel name |
| `ChannelEngineGlobalChannelName` | Global channel name |
| `ChannelEngineChannelId` | Channel id |
| `ChannelEngineCommercialOrderNo` | Commercial order number |
| `ChannelEngineChannelCustomerNo` | Customer number at the channel |
| `ChannelEngineCompanyRegistrationNo` | Company registration number |
| `ChannelEngineVatNo` | VAT number |
| `ChannelEngineMerchantComment` | Merchant comment |
| `ChannelEngineOrderFee` | Marketplace commission for the order |
| `ChannelEngineTotalFee` | Total marketplace commission |

The fees are recorded for information only. They are not deducted from the order total, since the customer pays the full amount.

### Order line properties

| Property | Description |
| --- | --- |
| `ChannelEngineFulfilledByMarketplace` | `true` on a line the marketplace fulfils. The line is already shipped, so it is never shipped or canceled from Omnium |
| `ChannelEngineChannelOrderLineNo` | The marketplace's own order line number |

### Order events

The event log of the order shows the user `ChannelEngine`.

| Event | Message |
| --- | --- |
| Order imported | `Imported from ChannelEngine (channel name), order channel order number.` The event carries the Channel Engine order as a JSON attachment |
| Order acknowledged | `Acknowledged in ChannelEngine as order number.` |
| Acknowledge failed | `Could not acknowledge order id in ChannelEngine. It will be retried on the next run.` |
| Cancel request not met | `ChannelEngine asked to cancel quantity more of code, which Omnium could not cancel because it was delivered. Answer the cancel request in ChannelEngine.` |
| Cancelation lines not matched | `ChannelEngine cancelled lines that Omnium could not match to a line on the order: names. Check them in ChannelEngine.` |
| Return lines not matched | `ChannelEngine returned lines that Omnium could not match to a line on the order: names. Check them in ChannelEngine.` |
