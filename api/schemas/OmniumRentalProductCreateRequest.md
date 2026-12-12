# OmniumRentalProductCreateRequest

Request for creation of rental products from existing product

**Fields:**

- `sourceProductId`: string, required — SKU id of the product or variant to use for new rental products. A product id that is not a SKU id is rejected
- `storeId`: string, required — A store for which the rental product will be associated
- `count`: integer (int32), required — How many rental products to create
- `warehouseCode`: string, nullable — If set, will reduce stock of the source product from this warehouse
- `prices`: List<[`OmniumPrice`](OmniumPrice.md)>, nullable — The prices set on the rental product, can also include deposit prices

**Used directly by endpoints in:**

- [Products | Rentals](../endpoints/products/rentals.md)
