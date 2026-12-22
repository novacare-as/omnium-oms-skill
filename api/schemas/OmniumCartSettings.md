# OmniumCartSettings

Settings for carts.

**Fields:**

- `isLiveCheckForUpdatesEnabled`: boolean — Not in use. Omnium does not read this value.
- `isOrderNumbersUsedAsCartNumber`: boolean — When true, new carts get their number from the order number series of the order type, and the order that is created from the cart keeps that number. When false, carts use the cart number series and the order gets a new number.
- `isMetaDataDeletedWhenCreatingCartFromOrder`: boolean — When true, a cart that is created from an order does not get the properties of the order.
- `isCartVersionEnabled`: boolean — A copy of the cart is stored each time it is saved. Users open earlier versions from Version list in the cart menu.
- `isCustomerMarketDefaultOnCart`: boolean — When a customer with a market is selected on a cart, the cart switches to that market. A cart that already has a payment keeps its market.
- `useEmployeeEmailAsSalesPersonId`: boolean — The sales person id of a cart is the e-mail of the employee who sells. Off, or for an employee without an e-mail, it is the employee number.
- `maximumNumberOfOrderLines`: integer (int32) — The most order lines a cart can have. 0 means the default, 100.
- `maximumNumberOfItems`: integer (int32) — Maximum sum of order line quantities in a shopping cart. 0 turns the check off.
- `isCartValidatedManually`: boolean — Carts are validated only when the user clicks Validate, not each time the cart is saved.
- `isUseUnitsInCart`: boolean — Products with more than one unit of measure get a unit selector when an order line is edited, on carts and orders.
- `isWarehouseHiddenInShipmentSelector`: boolean — The warehouse is not shown when shipment is chosen on a cart. Useful when the warehouse is allocated later in the order process.
- `showRecalculatePricesOnStoreSelected`: boolean — When the store or market changes on a cart with order lines, the user chooses whether to recalculate prices or keep them. When off, a market change recalculates prices and a store change keeps them.
- `isAskForMarketWhenMismatch`: boolean — When the customer's market differs from the cart's market, the user is asked whether to switch. When off, the market switches without asking.
- `isCustomerRelationsAddedAsCartContexts`: boolean — When a customer is added to a cart, the customer's relations become customer contexts on the cart (order form RelatedEntities of type CustomerContext), so the related customers' customer-specific prices and promotions apply to the cart as well. A relation to the cart's own customer is skipped, and adding a customer replaces the cart's contexts.
- `customerRelationTypesAsCartContexts`: List<string>, nullable — Names of the relation types (customerSettings.relationTypes) that become customer contexts. Empty means every relation type, including relations without a type.
- `isCartLimitedToOneCustomerContext`: boolean — A cart has at most one customer context. A customer with one relation that would become a context gets it as before; with several, none is added until the user chooses one, and the cart is priced for that one only. The chosen customer is also the kickback receiver when it can receive kickback. Applies while IsCustomerRelationsAddedAsCartContexts is on.
- `useCartCreationModal`: boolean — Opens a dialog to choose market, store and order type when a user creates a cart from the cart list, a customer or Add to cart. When off, the cart is created straight away.
- `commentTemplates`: List<[`OmniumCommentTemplate`](OmniumCommentTemplate.md)>, nullable — The comment templates that users can select when they write a comment on a cart.
- `defaultSalesOrigin`: string, nullable — Set on order lines added to a cart when the line has no sales origin of its own. Empty means "Omnium".
- `hiddenTabs`: List<string>, nullable — Built-in tabs to hide on the cart page for the whole tenant. Valid values are the tab ids: Products, OrderDetails, ProductCost and Recommendations. Custom views and GUI extension tabs are never hidden by this, and the last remaining tab is kept so the page is usable.
