# OmniumDisableFeatures

Features to turn off in the Omnium UI.

**Fields:**

- `disableAddProduct`: boolean — When true, the order line menu does not offer to add a product, replace products, add a charge or create a configurable product.
- `disableCreatePartialShipment`: boolean — When true, the order line menu does not offer to create a split shipment.
- `disableCreateOrderReturn`: boolean — When true, orders do not offer to create a return, in the order line menu or in the order preview.
- `disableCreateReplacementOrder`: boolean — When true, the order line menu does not offer to create a replacement order.
- `disableFilterInventory`: boolean — When true, the stock status filter in the order list is not available.
- `disableFilterPayment`: boolean — When true, the payment status, delivery and purchase order filters in the order list are not available.
- `disableCreateExchangeOrder`: boolean — The order line menu no longer offers creating an exchange order, and the API refuses to create one.
- `disableCreateGiftCard`: boolean — Hides the gift card menu in Omnium and turns gift cards off in the InStore app.
- `disableUserDashboards`: boolean — Hides the users' own home dashboards (default and personal) so only shared dashboards show.
