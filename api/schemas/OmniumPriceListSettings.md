# OmniumPriceListSettings

Settings for price lists.

**Fields:**

- `defaultProperties`: List<[`OmniumDefaultPropertyItem`](OmniumDefaultPropertyItem.md)>, nullable — Default properties on items
- `defaultPriceListType`: [`OmniumPriceListTypeEnum`](OmniumPriceListTypeEnum.md)
- `defaultIsStoreCostPriceEnabled`: boolean — Default value for "store cost price enabled" applied when creating new price lists or price list promotions.
- `propertiesToEnrichFromProduct`: List<string>, nullable — Product property keys copied onto the price list item's own Properties collection when items are enriched with product data. Values for listed keys are overwritten from the product (variant properties take precedence); other item properties are left untouched. Key matching is case-insensitive.
- `disableBasePriceEditing`: boolean — Locks the base prices on price list items - Cost, StoreCostPrice, StandardCost and UnitPrice - so they cannot be changed from the UI. Discounts, and every value derived from them, stay editable. For tenants whose base prices are owned by an upstream system: imports, connectors and the public API are unaffected, only the Omnium UI is held back.
