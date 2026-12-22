# Product export

Source: https://docs.omnium.no/docs/plugins/Marketplace/ChannelEngine/products

> Export products from Omnium to Channel Engine.

Products, prices and stock are exported for the market in `ExportMarketId`. Channel Engine holds one product catalog with one price per product, so a connector exports exactly one market. The connector is not set up for an export until `ExportMarketId` is set to an existing market.

Turn on `IProductExporter`. A product is exported when it is saved in Omnium. The products that are exported are the active, non-virtual products that belong to the export market, in the content language of the market.

| Channel Engine field | Omnium source |
| --- | --- |
| `MerchantProductNo` | SKU id of a variant or a single-SKU product, product id of a parent. Cut to 64 characters |
| `ParentMerchantProductNo` | Product id of the parent, on a variant |
| `Name` | Product name, cut to 256 characters. A variant uses the parent's name when it has none |
| `Description` | Description, then short description, then the parent's |
| `Brand`, `Color` | Brand and color, falling back to the parent's |
| `Size`, `Ean` | Size, and EAN or first GTIN |
| `VatRateType` | `EXEMPT` for a tax rate of 0, `STANDARD` for the market's default rate or higher, `REDUCED` for a lower rate. Not sent when the product has no tax rate |
| Images | Up to ten images, the main image first, then in sort order |

Inactive variants are not exported. A product that is deleted in Omnium is deleted from Channel Engine. Stock and price are not part of the product content; they are sent separately.

When a full product sync finds that Omnium no longer exports a product, because it was deleted, deactivated or moved out of the export market, the product is kept in Channel Engine. With `ZeroStockOfRemovedProducts` set to `true` its stock is set to 0. The product gets its stock back if it returns.
