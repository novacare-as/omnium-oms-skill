# OmniumProductSearchSettings

Settings for product searches.

**Fields:**

- `isInStockBoosted`: boolean — When true, products in stock come first in free-text searches.
- `inStockBoosting`: number (double) — The boost value for products in stock when IsInStockBoosted is true.
- `isPromotionBoosted`: boolean — When true, products in a promotion come first in free-text searches.
- `promotionBoosting`: number (double) — The boost value for products in a promotion when IsPromotionBoosted is true.
- `isPopularityBoosted`: boolean — When true, products with a higher popularity come first in free-text searches.
- `popularityBoosting`: number (double) — The boost value for popularity when IsPopularityBoosted is true.
- `isPricesExcludedFromSearch`: boolean — When true, product searches in the public API return only the first price of each product.
- `isFuzzinessAuto`: boolean — When true, a free-text search that finds nothing runs again and allows small spelling differences.
- `aggregationSize`: integer (int32) — The maximum number of values in each facet of a product search. A request can set its own size. 0 means the default size.
- `prefixBoost`: number (double) — The boost value in free-text searches for products whose name starts with the search words, or has them near the start.
- `boostedProperties`: List<[`OmniumProductSearchBoostedProperty`](OmniumProductSearchBoostedProperty.md)>, nullable — How much a match in each field counts in free-text searches. When a field is searchable, Omnium searches only the searchable fields.
- `isNewerProductsBoosted`: boolean — When true, products published in the last `NewerProductsBoostingNumberOfDays` days come first in free-text searches.
- `newerProductsBoosting`: number (double) — The boost value for new products when IsNewerProductsBoosted is true.
- `newerProductsBoostingNumberOfDays`: integer (int32) — How long after publishing a product counts as new. Empty means 90.
- `isSynonymsApplied`: boolean — Free-text searches are expanded with the synonyms on the Synonyms tab.
