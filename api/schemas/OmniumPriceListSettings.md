# OmniumPriceListSettings

Settings for price lists.

**Fields:**

- `defaultProperties`: List<[`OmniumDefaultPropertyItem`](OmniumDefaultPropertyItem.md)>, nullable — Default properties on items
- `defaultPriceListType`: [`OmniumPriceListTypeEnum`](OmniumPriceListTypeEnum.md)
- `defaultIsStoreCostPriceEnabled`: boolean — Default value for "store cost price enabled" applied when creating new price lists or price list promotions.
- `propertiesToEnrichFromProduct`: List<string>, nullable — Product property keys copied onto the price list item's own Properties collection when items are enriched with product data. Values for listed keys are overwritten from the product (variant properties take precedence); other item properties are left untouched. Key matching is case-insensitive.
- `disableBasePriceEditing`: boolean — Locks the base prices on price list items - Cost, StoreCostPrice, StandardCost and UnitPrice - so they cannot be changed from the UI. Discounts, and every value derived from them, stay editable. For tenants whose base prices are owned by an upstream system: imports, connectors and the public API are unaffected, only the Omnium UI is held back.
- `standardCostMode`: [`OmniumStandardCostMode`](OmniumStandardCostMode.md)
- `fullViewMarginPlacement`: [`OmniumPriceListMarginPlacement`](OmniumPriceListMarginPlacement.md)
- `fullViewPropertyKeys`: List<string>, nullable — Keys of the price list item properties the Full view in Omnium shows in a column of their own, as a dropdown when the property has a value list. Empty shows no such column.
- `campaignRepeatWarningDays`: integer (int32), nullable — Warns on a price list item when the same product is on another campaign price list, past or planned, whose period overlaps this list's period widened by this many days on both sides. Price lists for customers or customer groups do not count. Empty or 0 turns the warning off.
