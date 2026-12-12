# OmniumGetTopSellingProductsRecommendationsRequest

A request for the top-selling products.

**Fields:**

- `since`: string (date-time) — Counts the sales since this date. Not used when CategoryIDs is set.
- `storeIds`: List<string>, nullable — The IDs of the stores to count the sales in.
- `marketIds`: List<string>, nullable — The IDs of the markets to count the sales in.
- `includeProductData`: boolean — When true, the result includes the product data.
- `isInStockRequired`: boolean — When true, the result includes only products that are in stock.
- `categoryIDs`: List<string>, nullable — Optional category filter. When set, top sellers are ranked by the precomputed product popularity index (sales over the popularity window, scoped to the first Omnium.Public.Recommendations.Models.OmniumGetTopSellingProductsRecommendationsRequest.MarketIds entry or global) rather than by Omnium.Public.Recommendations.Models.OmniumGetTopSellingProductsRecommendationsRequest.Since, which does not apply to category-filtered queries. Requires the popularity index to be populated for the tenant.

**Used directly by endpoints in:**

- [Products | Recommendations](../endpoints/products/recommendations.md)
