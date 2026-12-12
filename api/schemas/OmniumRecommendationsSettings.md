# OmniumRecommendationsSettings

Settings for product recommendations.

**Fields:**

- `isCartRecommendationsEnabled`: boolean — When true, the UI shows product recommendations on carts and on the product page.
- `isProductParentIdPreferred`: boolean — Not in use. Omnium does not read this value.
- `excludeOutOfStock`: boolean — Remove products with no available inventory from recommendation results. Products marked as backorder are kept.
- `priceBand`: [`OmniumRecommendationPriceBand`](OmniumRecommendationPriceBand.md)
