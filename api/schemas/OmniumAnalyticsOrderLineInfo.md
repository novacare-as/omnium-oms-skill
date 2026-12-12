# OmniumAnalyticsOrderLineInfo

The order line data on an analytics order line: quantities, prices, cost and profit.

**Fields:**

- `lineItemId`: string, nullable — The unique identifier for the line item.
- `name`: string, nullable — The name of the line item.
- `skuId`: string, nullable — The SKU identifier for the line item.
- `quantity`: number (decimal) — The quantity of the line item.
- `returnQuantity`: number (decimal) — The quantity returned for the line item.
- `discountedPrice`: number (decimal) — The discounted price of the line item.
- `discountedPriceExclTax`: number (decimal) — The discounted price excluding tax.
- `taxRate`: number (decimal) — The tax rate applied to the line item.
- `extendedPrice`: number (decimal) — The extended price for the line item.
- `extendedPriceExclTax`: number (decimal) — The extended price excluding tax.
- `costTotal`: number (decimal) — The total cost associated with the line item.
- `profit`: number (decimal) — The profit generated from the line item.
- `profitPercent`: number (decimal) — The profit percentage for the line item.
- `deliveredQuantity`: number (decimal) — The quantity that has been delivered.
- `deliveredDate`: string (date-time), nullable — The date the line item was delivered.
- `canceledQuantity`: number (decimal) — The quantity that has been canceled.
- `canceledDate`: string (date-time), nullable — The date the line item was canceled.
- `replacedQuantity`: number (decimal), nullable — The quantity that has been replaced (if applicable).
- `replacedDate`: string (date-time), nullable — The date the line item was replaced.
- `readyForPickupQuantity`: number (decimal), nullable — The quantity ready for pickup (if applicable).
- `readyForPickupDate`: string (date-time), nullable — The date the line item is ready for pickup.
- `replacementType`: string, nullable — The type of replacement for the line item.
- `replacementReason`: string, nullable — The reason for the replacement of the line item.
- `properties`: List<[`OmniumAnalyticsPropertyItem`](OmniumAnalyticsPropertyItem.md)>, nullable — Properties
- `lowestGeneralPrice`: number (decimal), nullable — The general price of one unit on the order date: the price the cart would charge a customer club member with no customer or customer group prices, in the order's store. Read-only, and only set when the tenant has the lowest general price turned on.
- `lowestGeneralPriceExclTax`: number (decimal), nullable — The lowest general price of one unit excluding tax.
- `lowestGeneralPriceDate`: string (date-time), nullable — When the lowest general price was looked up.
- `lowestGeneralPriceSource`: string, nullable — Where the lowest general price came from: Current (the product's prices shortly after the sale), History (the product's prices on the order date, looked up later) or PlacedPrice (no general price was found, so the line's own placed price stands in for it).
- `lowestGeneralPriceTotal`: number (decimal), nullable — The lowest general price times the net quantity of the line.
- `lowestGeneralPriceTotalExclTax`: number (decimal), nullable — The lowest general price total excluding tax.
- `extraDiscount`: number (decimal), nullable — The discount the line got below the lowest general price, after line discounts. Negative when the customer paid more than the general price.
- `extraDiscountExclTax`: number (decimal), nullable — The extra discount excluding tax.
