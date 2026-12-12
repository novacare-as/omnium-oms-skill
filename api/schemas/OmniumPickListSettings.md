# OmniumPickListSettings

Settings for pick lists and order prints.

**Fields:**

- `showReturnFormOnSingleOrderPrint`: boolean — When true, Omnium prints a return form after each order when single orders are printed from a pick list or from the order page.
- `returnFormType`: string, nullable — The layout of the return form: ReturnFormFront or ReturnFormBack. Empty means ReturnFormFront.
- `pickListFormType`: string, nullable — The layout of the overview that is printed from a pick list: PickListExtended or PickListSimple. Empty means PickListExtended.
- `orderDetailsTemplate`: string, nullable — The layout of each order when single orders are printed from a pick list or from the order page: OrderDetailsExtended, OrderDetailsSimple or OrderDetailsList. Empty means OrderDetailsExtended.
- `changeOrdersToInProgressOnCreation`: boolean — Not in use. Omnium does not read this value.
- `ignoreShipmentStatusFilter`: boolean — When true, the status filter in the orders to pick matches the status of the order, not the status of each shipment. When false, the shipment must also have one of the selected statuses.
- `singleShipmentPerPageOnPickListPrintFromOrder`: boolean — When a pick list is printed from the order page and the order has several shipments, each shipment starts on a new page with its own order header. Only with the List order template.
- `showAllShipmentsOnSingleOrdersPrintFromPickList`: boolean — When single orders are printed from a pick list, all shipments on each order are printed, also shipments that are not in the pick list. When off, only the shipments in the pick list are printed.
- `returnFormOnSamePageIfPossible`: boolean — The Standard return form follows the order on the same sheet when there is room. When off, it starts on a new page. The Back page layout always starts on a new page.
- `extendedPickListOptions`: [`OmniumExtendedPickListOptions`](OmniumExtendedPickListOptions.md)
- `showInStockItemsOnPickList`: boolean — Adds an In stock column with the warehouse quantity of each line to the Extended and List order templates and to the Extended overview. Simple has no column for it.
- `hideCommentsOnPickListOrders`: boolean — Customer comments and internal comments are left out of the order cards in Orders to pick.
- `allowedOrderStatuses`: List<string>, nullable — Order statuses the user can set on all orders in a pick list with the Set to buttons. Only statuses that exist on the Online order type are shown, and Set to In progress is always there while the pick list is New.
- `ordersToPickStatuses`: List<string>, nullable — The order statuses the status filter starts with when a user opens Orders to pick or resets the filters. Empty means New and In progress. A filter the user has already used in the browser keeps its statuses.
- `defaultRestAction`: string, nullable — Pre-selected on a pick list line when the picked quantity is lower than ordered and the picker has not chosen a deviation handling. Also used when an order line is picked partially from Orders to pick. Empty means the picker chooses.
- `reallocateOnCannotPick`: boolean — Lets the Cannot pick action in the picking view reallocate the order line instead of cancelling it. Requires SplitCancelledOrderlinesToStatus on the order type to point at one of its own statuses.
- `excludeOrdersWithRequestedDeliveryDateByDefault`: boolean — Turns on the "Exclude orders with requested date" filter when Orders to pick opens. The user can still switch it off for the current visit.
