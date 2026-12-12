# OmniumPriceReference

An entry in the lowest price history of a product.

**Fields:**

- `currencyCode`: string, nullable — The currency code of the price.
- `marketId`: string, nullable — The ID of the market of the price.
- `unit`: string, nullable — The unit the price is given in. A product sold in several units (piece, pack, pallet) has one lowest price per unit. Null for a price that names no unit.
- `date`: string (date-time) — The date of the price entry.
- `promotionId`: string, nullable — The ID of the promotion that gave the price, when a promotion gave it.
- `priceListId`: string, nullable — The ID of the price list that gave the price, when a price list gave it.
- `promotionName`: string, nullable — The name of the promotion that gave the price, when a promotion gave it.
- `unitPrice`: number (decimal) — The price of one unit.
- `isCurrentPrice`: boolean, nullable — When true, this is the current price of the product. Null when it is not the current price.
