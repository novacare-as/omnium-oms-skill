# OmniumReturnSettings

Settings for returns.

**Fields:**

- `returnTypes`: List<[`OmniumReturnType`](OmniumReturnType.md)>, nullable — The reasons that users select for each returned line. When the list has types, each line must have one.
- `defaultUpdateStock`: boolean — When true, update stock is on by default for each returned line. A return type with its own UpdateInventory value overrides this.
- `returnStatuses`: List<[`OmniumReturnStatus`](OmniumReturnStatus.md)>, nullable — The statuses of returns, with their workflow steps. Empty means the built-in return statuses.
- `hideCreateClaim`: boolean — Removes the Create claim / complaint switch from the return dialog. The switch shows only when project types exist. Turning it on creates a project of the chosen type with the return and switches off crediting the payment.
- `hideReturnReason`: boolean — Removes the free-text Return reason field from each line in the return dialog. The Return type list is not affected.
- `hideComment`: boolean — Removes the Comment field for the whole return from the return dialog.
- `hideUpdateStock`: boolean — Removes the Update stock column from the return dialog, so users can't change it per line. Lines still follow the default above and the return type.
- `createReturnLabel`: boolean — Shows Create return label in the return dialog. The user picks one of the market's shipment options with a return product, and the return workflow books the return shipment. Nothing shows when the market has no such option.
- `isDisableCreditShippingCost`: boolean — The Credit shipping switch in the return dialog is locked off. Credit shipping on full return still credits shipping automatically when it is on.
- `isAllowOneReturnChargePerOrder`: boolean — When an earlier return on the order already has a return charge, the switch Customer should pay for return shipment cost is turned off and locked in the return dialog.
- `isReturnSplitOrdersToMainWarehouse`: boolean — When a return shipment is booked for an order with more than one shipment, it is addressed to the market's default warehouse. Other returns go to the shipment's warehouse, or the order's store.
- `isReturnLabelWeightFromProductColli`: boolean — When a return shipment is booked without packages, the parcel weight is the colli weight of the returned products times the returned quantity. Without colli weight, the default package of the shipping option is used.
- `isAutoCreditShipmentOnFullReturn`: boolean — When a return leaves every order line returned or cancelled, shipping is credited automatically. This applies to returns from the return dialog, the in-store app and the API. In the return dialog, Credit shipping is then offered only on the return that completes the order.
- `isAutoCreditLowestShipmentCostOnFullReturn`: boolean — On an order with several shipments, the automatic credit on a full return from the in-store app or the API is the shipping cost of the cheapest shipment. Whenever shipping is credited, the return dialog shows the cheapest shipment's cost, but it credits the order's total shipping.
- `defaultReturnOrderType`: string, nullable — The Create button on the Returns list makes a return that has no original order, with this order type. None hides the Create button.
- `highlightedProperties`: List<string>, nullable — The property keys whose values show on returns in the return lists and on the return.
- `returnProjectTypeFilter`: string, nullable — Limits the project types under Create claim / complaint in the return dialog to one category.
- `tagSettings`: List<[`OmniumTagSettings`](OmniumTagSettings.md)>, nullable — The tags that users can set on returns.
