# OmniumProductTypeItem

A product type: a set of properties for the products of that type.

**Fields:**

- `name`: string, nullable — The name of the product type. Products refer to the type by this name.
- `productTypeItems`: List<[`OmniumInheritablePropertyItem`](OmniumInheritablePropertyItem.md)>, nullable — The properties that products of this type get.

**Used directly by endpoints in:**

- [Settings | Products](../endpoints/settings/products.md)
