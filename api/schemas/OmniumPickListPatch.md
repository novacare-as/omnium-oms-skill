# OmniumPickListPatch

A partial update of a pick list. Only the fields that you set are changed.

**Fields:**

- `id`: string, nullable — The ID of the pick list.
- `properties`: List<[`OmniumPropertyItem`](OmniumPropertyItem.md)>, nullable — The properties to add or update. An empty list removes all properties.
- `status`: string, nullable — The new status of the pick list.

**Used directly by endpoints in:**

- [Orders | Pick Lists](../endpoints/orders/pick-lists.md)
