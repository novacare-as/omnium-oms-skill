# OmniumOrderLineProductTypeItem

The properties the in-store app asks for when a product of one product type is added to a cart.

**Fields:**

- `productType`: string, nullable — The product type, as set on the product (`productType`).
- `properties`: List<[`OmniumOrderLinePropertyItem`](OmniumOrderLinePropertyItem.md)>, nullable — The properties that the app asks for, and whether each one must have a value before the product is added.
