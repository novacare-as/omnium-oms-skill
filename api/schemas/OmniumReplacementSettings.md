# OmniumReplacementSettings

Settings for replacement orders.

**Fields:**

- `replacementTypes`: List<[`OmniumTranslationKeys`](OmniumTranslationKeys.md)>, nullable — The reasons that users can select for the lines of a replacement order.
- `isMetaDataDeleted`: boolean — When true, replacement orders and exchange orders do not get the properties of the original order and its order lines.
- `isReplacementOrderUnreplaceable`: boolean — When true, users cannot create a replacement order from an order that is a replacement order.
- `deletedMetaDataOnOrderLine`: List<string>, nullable — Property keys that Omnium removes from the order lines of replacement orders and exchange orders.
- `deletedMetaDataOnOrder`: List<string>, nullable — Property keys that Omnium removes from replacement orders and exchange orders when IsMetaDataDeleted is false.
- `removeDiscountsFromReplacementOrders`: boolean — When a replacement order is created, the paid price becomes the line price and all discounts from the original order are removed.
- `useOrderLineNumberOptions`: boolean — When true, the order lines of replacement orders and exchange orders get the next number from the order line number options (1, 2, 3) instead of the original line item ID with the order suffix ("2-R1"). It has no effect when the tenant has no order line number options. A replacement order line keeps the ID of the line it replaces in the property ReplacedLineItemId.
