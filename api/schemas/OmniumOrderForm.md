# OmniumOrderForm

Order form, containing shipments, payments and line items for order

**Fields:**

- `shipments`: List<[`OmniumShipment`](OmniumShipment.md)>, nullable — All order shipments
- `lineItems`: List<[`OmniumOrderLine`](OmniumOrderLine.md)>, nullable — All order lines / products
- `discounts`: List<[`OmniumDiscount`](OmniumDiscount.md)>, nullable — All discounts
- `payments`: List<[`OmniumPayment`](OmniumPayment.md)>, nullable — All order payments
- `relatedEntities`: List<[`OmniumRelatedEntity`](OmniumRelatedEntity.md)>, nullable — Typed links to entities the cart or order depends on: on a POS cart or order, the orders added to the sale (type "PaysFor", entity "Order", id = order ID); on such an order, the POS order that paid for it (type "PaidBy").
- `shippingDiscountTotal`: number (decimal) — Calculated:Total shipping discounts
- `shippingSubTotal`: number (decimal) — Calculated: Shipping cost without discounts
- `shippingSubTotalExclTax`: number (decimal) — Calculated: shipping cost without discounts excl tax
- `shippingCreditedTotal`: number (decimal) — Calculated: Total shipping cost credited
- `cartName`: string, nullable — Name of cart / offer, such as "A special offer for a special customer". This is typically used in scenarios where a customer is presented with an offer (in form of a cart).
- `cartId`: string, nullable — Unique ID of cart
- `purchaseOrderId`: string, nullable — Purchase order ID (if order was created from a purchase order)
- `couponCodes`: List<string>, nullable — List of CouponCodes added by user
- `shippingTotal`: number (decimal), read-only — Calculated: Total shipping cost.
- `handlingTotal`: number (decimal) — Cost of handling
- `orderLevelTax`: number (decimal) — Order level tax amount
- `taxTotal`: number (decimal) — Calculated: Total tax amount (line item level and order level)
- `discountAmount`: number (decimal) — Calculated: Total discount amount
- `subTotal`: number (decimal) — Calculated: Order total without shipment cost
- `subTotalExclTax`: number (decimal) — Calculated: Order total without shipment cost and without tax
- `total`: number (decimal) — Calculated: Order total, including shipment cost, tax, and discounts
- `totalExclTax`: number (decimal) — Calculated: Order total, including shipment cost and discounts, but without tax
- `authorizedPaymentTotal`: number (decimal) — Total amount authorized by payment providers
- `capturedPaymentTotal`: number (decimal) — Total amount captured by payment providers
- `creditPaymentTotal`: number (decimal) — Total amount credited by payment providers
- `properties`: List<[`OmniumPropertyItem`](OmniumPropertyItem.md)>, nullable — Custom properties
- `charges`: List<[`OmniumCharge`](OmniumCharge.md)>, nullable, **deprecated** — Obsolete: Add order lines instead. A list of additional charges for the order
- `fullRefund`: boolean — True if order should be fully refunded
- `isPriority`: boolean, nullable — Possible to mark the order with priority
- `grossRoundoff`: number (decimal), nullable — Set by external systems. Is added to orderform.total.
