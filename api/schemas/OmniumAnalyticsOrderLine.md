# OmniumAnalyticsOrderLine

An analytics line for an order line, a return order line or a shipment. It holds data about the order, product, customer, store and more.

**Fields:**

- `id`: string, nullable — The unique ID of the analytics order line. It is made from the language, currency, market, order ID and the ID of the line or shipment.
- `market`: string, nullable — Order market
- `currency`: string, nullable — Order currency
- `language`: string, nullable — Language (product information language)
- `orderLine`: [`OmniumAnalyticsOrderLineInfo`](OmniumAnalyticsOrderLineInfo.md)
- `shipment`: [`OmniumAnalyticsShipment`](OmniumAnalyticsShipment.md)
- `order`: [`OmniumAnalyticsOrder`](OmniumAnalyticsOrder.md)
- `returnOrder`: [`OmniumAnalyticsReturnOrder`](OmniumAnalyticsReturnOrder.md)
- `product`: [`OmniumAnalyticsProduct`](OmniumAnalyticsProduct.md)
- `supplier`: [`OmniumAnalyticsSupplier`](OmniumAnalyticsSupplier.md)
- `customer`: [`OmniumAnalyticsCustomer`](OmniumAnalyticsCustomer.md)
- `promotion`: [`OmniumAnalyticsPromotion`](OmniumAnalyticsPromotion.md)
- `store`: [`OmniumAnalyticsStore`](OmniumAnalyticsStore.md)
- `warehouse`: [`OmniumAnalyticsStore`](OmniumAnalyticsStore.md)
- `pickupWarehouse`: [`OmniumAnalyticsStore`](OmniumAnalyticsStore.md)
- `returnWarehouse`: [`OmniumAnalyticsStore`](OmniumAnalyticsStore.md)
- `invoiceAddress`: [`OmniumAnalyticsAddress`](OmniumAnalyticsAddress.md)
- `shippingAddress`: [`OmniumAnalyticsAddress`](OmniumAnalyticsAddress.md)
- `payment`: [`OmniumAnalyticsPayment`](OmniumAnalyticsPayment.md)
- `contactPerson`: [`OmniumAnalyticsContactPerson`](OmniumAnalyticsContactPerson.md)
- `analyticsOrderLineType`: string, nullable — The type of the analytics line: OrderLine, ReturnOrderLine or Shipment. Use it to search or filter.
