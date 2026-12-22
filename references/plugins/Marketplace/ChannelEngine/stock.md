# Stock export

Source: https://docs.omnium.no/docs/plugins/Marketplace/ChannelEngine/stock

> Export stock from Omnium to Channel Engine.

Stock is exported for the market in `ExportMarketId`, as described in [Product export](products.md). Turn on `IInventoryExporter`. Stock is sent when inventory changes in Omnium.

| `UseStockLocations` | Where stock goes |
| --- | --- |
| `false` (default) | The default warehouse of the export market, to the default stock location of Channel Engine |
| `true` | Per Channel Engine stock location, from the warehouse mapping. Requires the Channel Engine "advanced order management" add-on |

With `UseStockLocations`, map each warehouse to a stock location.

| Key group | Key | Value |
| --- | --- | --- |
| `ChannelEngineStockLocationByWarehouse` | `WH-OSLO` | `12` |

The stock of a location is the available quantity summed over every warehouse mapped to it, and 0 where the product has none. Stock in a warehouse without a mapping row is not exported. A row is ignored when the stock location id is not a whole number or when the warehouse is `*`.
