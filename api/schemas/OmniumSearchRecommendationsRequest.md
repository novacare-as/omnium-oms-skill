# OmniumSearchRecommendationsRequest

A request for product recommendations, based on products, a cart or a customer.

**Fields:**

- `productIds`: List<string>, nullable — The IDs of the products to get recommendations for. When empty, Omnium uses the products in the cart.
- `skuIds`: List<string>, nullable — SKU IDs. The search does not use this value.
- `cartId`: string, nullable — The ID of a cart. Omnium does not recommend products that are in the cart.
- `customerId`: string, nullable — The ID of a customer. Omnium does not recommend products that the customer ordered before.
- `storeIds`: List<string>, nullable — The IDs of the stores to get recommendations for. When empty, Omnium uses the store of the cart, if a cart is given.
- `boostedProperties`: List<[`OmniumPropertyItem`](OmniumPropertyItem.md)>, nullable — Product properties to boost. The search does not use this value.
- `excludedProperties`: List<[`OmniumPropertyItem`](OmniumPropertyItem.md)>, nullable — Product properties to exclude. The search does not use this value.
- `includedProperties`: List<[`OmniumPropertyItem`](OmniumPropertyItem.md)>, nullable — Product properties to include. The search does not use this value.

**Used directly by endpoints in:**

- [Products | Recommendations](../endpoints/products/recommendations.md)
