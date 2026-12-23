# OmniumOrderLineSettings

Settings for order lines.

**Fields:**

- `defaultProperties`: List<[`OmniumDefaultPropertyItem`](OmniumDefaultPropertyItem.md)>, nullable — Property definitions for order lines.
- `splitMultibuyPromotionOrderLines`: boolean — When true, Omnium splits order lines when it applies multibuy promotions.
- `enrichDefaultPropertiesFromProduct`: boolean — When true, an order line gets each property of the product that the line does not have, and the product default properties with their default values. Prefer `PropertiesToEnrichOrderLineFromProduct`, which copies only the listed properties.
- `propertiesToEnrichOrderLineFromProduct`: List<string>, nullable — The property keys that Omnium copies from the product to an order line that does not have them. A value on the variant comes before a value on the product.
- `propertiesToEnrichOrderLineFromCategory`: List<string>, nullable — The property keys (e.g. pickupDepartment) that Omnium copies from the product categories to an order line that does not have them. The main category is read first. A category without the property uses the value of its parent category, when the parent is on the product.
- `propertiesToEnrichOrderLineFromPrice`: List<string>, nullable — Properties of the selected price (e.g. IsCustomerClubSpecificPrice, PriceListId, PromotionName, or a custom property key on the price) to enrich onto the order line as custom properties. Enrichment runs every time a price is selected for the order line, so the values follow price recalculations (e.g. when a customer club member is added to the cart). The special key "LowestPrice" enriches the product's lowest price (from LowestPriceHistory, matching the order's market and currency) once, when the item is added to cart.
- `propertiesToExcludeFromConfigurableProduct`: List<string>, nullable — Features from the original product that are not copied when creating a configurable product
- `propertiesToEnrichOrderLineFromPriceList`: List<string>, nullable — Only in use for configurable products. Selected properties are enriched when the configurable product is created
- `modifiedReasons`: List<[`OmniumTranslationKeys`](OmniumTranslationKeys.md)>, nullable — The reasons that users can select when they change an order line. When the list is not empty, a user must select a reason to save a changed order line.
- `cancellationTypes`: List<[`OmniumCancellationType`](OmniumCancellationType.md)>, nullable — The reasons that users can select when they cancel order lines. When the list is not empty, the user must select a reason for each canceled line. On claims, a cancellation type is the reason code of a product line.
- `isCancelCommentRequired`: boolean — When true, users must write a comment when they cancel order lines.
- `isOrderLineDeleteEnabled`: boolean — Shows "Delete order line" in the order line menu of an order in Omnium UI. The line, with the components of a package or bundle line, is removed from the order form and from its shipment, and its inventory reservation is released. No notification, refund or ERP message is sent, so a cancellation stays the way to tell the customer or other systems about a removed line.
- `discountReasonCodes`: List<[`OmniumTranslationKeys`](OmniumTranslationKeys.md)>, nullable — Configurable reason codes for manual discounts. When this list is non-empty a reason code must be selected when applying an order line, mass order line, or order-level discount.
- `orderLineProductTypes`: List<[`OmniumOrderLineProductTypeItem`](OmniumOrderLineProductTypeItem.md)>, nullable — Properties to fill on an order line, per product type. When a product whose type is listed here is added to a cart in the in-store app, the app asks for these properties and saves them in the properties of the order line.
