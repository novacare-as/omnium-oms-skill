# OmniumAnalyticsProduct

The product on an analytics order line.

**Fields:**

- `name`: string, nullable — The name of the product.
- `variantName`: string, nullable — The variant-level name of the product: the resolved name plus the color and size it does not already carry. Unlike Name, which falls back to the master product name for variants without their own name, this always identifies the single variant.
- `skuId`: string, nullable — The SKU (Stock Keeping Unit) identifier for the product.
- `brand`: string, nullable — The brand associated with the product.
- `size`: string, nullable — The size of the product.
- `gender`: string, nullable — The gender category for the product.
- `color`: string, nullable — The color of the product.
- `productType`: string, nullable — The type of the product.
- `productId`: string, nullable — The unique identifier for the product.
- `parentId`: string, nullable — The parent ID for the product (if applicable).
- `ean`: string, nullable — The EAN (European Article Number) for the product.
- `mainCategory`: string, nullable — The main category for the product.
- `categories`: List<string>, nullable — A list of categories the product belongs to.
- `catalogNodes`: List<string>, nullable — A list of catalog nodes the product belongs to
- `isExcludedFromAnalytics`: boolean — When true, analytics searches exclude this product by default.
