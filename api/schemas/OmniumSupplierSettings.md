# OmniumSupplierSettings

Settings for suppliers.

**Fields:**

- `defaultProperties`: List<[`OmniumDefaultPropertyItem`](OmniumDefaultPropertyItem.md)>, nullable — Supplier properties
- `useLocalSupplier`: boolean — When a user without administrator rights creates a supplier, the supplier is made available only to the stores the user has access to. Administrators and API users are not affected, and existing suppliers keep their stores.
- `prioritizeStoreGroupsOnCreate`: boolean — Stores links the supplier to each of the user's stores. Store groups links it to the groups of those stores instead, so new stores in a group get the supplier too; a store without a group is linked directly.
- `useStrictAssortment`: boolean — Products offered on purchase orders and in reorder suggestions are those with one of the supplier's assortment codes, instead of those with the supplier set on the product. A supplier without assortment codes still uses the supplier on the product.
- `tagSettings`: List<[`OmniumTagSettings`](OmniumTagSettings.md)>, nullable — Supplier tags
- `addressTypes`: List<string>, nullable — The types a user can choose when adding an address to a supplier. Empty means the address purposes set for the whole tenant.
