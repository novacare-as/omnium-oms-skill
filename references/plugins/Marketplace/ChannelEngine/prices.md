# Price export

Source: https://docs.omnium.no/docs/plugins/Marketplace/ChannelEngine/prices

> Export prices from Omnium to Channel Engine.

Prices are exported for the market in `ExportMarketId`, as described in [Product export](products.md). A price is sent with every product, and when a price list is activated or deactivated (`IPriceListExporter`). The price is the selling price that Omnium would use now in the export market, the winning price across price lists and campaigns, including VAT. A product that has no price in the market is left out, as 0 would list it for free. Price lists for a single store are skipped.

The price of the export market goes to the default price of the product in Channel Engine. Channel Engine has one default price, so the price in each further market goes to a custom field of the product. Point a channel at that field in its offer mapping in Channel Engine.

| Key group | Key | Value |
| --- | --- | --- |
| `ChannelEnginePriceFieldByMarket` | `SE` | `Price_SE` |
| `ChannelEnginePriceFieldByMarket` | `DE` | `Price_DE` |

A row without a market or a field key is ignored, as is a field key longer than 100 characters. When several markets share one field key, all of their rows are ignored, since one market's price would overwrite another's.
