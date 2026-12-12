# OmniumPropertyList

A named set of product property keys. A product search or query with `PropertyListId` returns only the
product properties whose keys are in the set.

**Fields:**

- `name`: string, nullable — The name of the property list.
- `id`: string, nullable — The ID that a product search or query gives in `PropertyListId`.
- `properties`: List<[`OmniumPropertyItem`](OmniumPropertyItem.md)>, nullable — The properties in the set. Only their keys are used.
