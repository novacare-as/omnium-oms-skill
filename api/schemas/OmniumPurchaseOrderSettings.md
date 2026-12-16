# OmniumPurchaseOrderSettings

Settings for purchase orders, deliveries, goods reception and reorder suggestions.

**Fields:**

- `purchaseOrderStatuses`: List<[`OmniumPurchaseOrderStatus`](OmniumPurchaseOrderStatus.md)>, nullable — The statuses of purchase orders. Empty uses the default statuses Draft, New, Confirmed, Completed and Cancelled.
- `averageDailyUsageDays`: integer (int32) — How many days of order history reorder suggestions use to calculate average daily sales. Empty or 0 means 100.
- `leadTimeSafetyMarginDays`: integer (int32) — Days added to the lead time when reorder suggestions calculate the minimum quantity, as an extra buffer. A margin above 0 on the supplier overrides it. 0 means no margin.
- `defaultAverageLeadTimeDays`: integer (int32) — Used by the workflow step that sets the expected delivery date when a purchase order has no requested delivery date and the supplier has no default lead time. Empty or 0 means 10 days.
- `createInternalTransfersForPickUpWarehouses`: boolean — At goods reception, sales orders that reserved the goods and are picked up in another store get an internal transfer from the receiving warehouse to that store.
- `reorderSuggestionsMinQuantityRoundUp`: boolean — Reorder suggestions round the minimum quantity up to a whole number. When off, it is rounded to the nearest whole number.
- `createInternalTransfersForPickUpWarehousesStatus`: string, nullable — The internal transfers get this purchase order status, and its workflow runs. Empty keeps the status they are created with.
- `nonPurchasableAssortmentCodes`: List<string>, nullable — Assortment codes that cannot be purchased
- `showCustomerReservationsOnPurchaseOrderPrint`: boolean — The purchase order printout lists the customer orders that have reserved each line.
- `tagSettings`: List<[`OmniumTagSettings`](OmniumTagSettings.md)>, nullable — The tags that users can set on purchase orders and deliveries.
- `updateOrderStatusWhenEstimatedDeliveryDateChanged`: boolean — When the estimated delivery date of a purchase order or delivery changes, linked sales orders that are not fully delivered get the status below, and its workflow runs.
- `includePackagesInPurchaseOrders`: boolean — Order lines for packages are listed in Customer orders, so the package itself is ordered from the supplier. When off, only the components are listed.
- `updateToStatus`: string, nullable — The status the sales orders get. Empty turns the update off.
- `disabledForStatuses`: List<string>, nullable — Sales orders in one of these statuses are not changed.
- `defaultProperties`: List<[`OmniumDefaultPropertyItem`](OmniumDefaultPropertyItem.md)>, nullable — Custom properties offered as ready-made fields when editing a purchase order.
- `highlightedProperties`: List<string>, nullable — Purchase order property keys shown directly on the purchase order and in its lines overview.
- `facetProperties`: List<string>, nullable — Purchase order property keys to be searchable as facets in purchase order search
- `deliveryDefaultProperties`: List<[`OmniumDefaultPropertyItem`](OmniumDefaultPropertyItem.md)>, nullable — Custom properties offered as ready-made fields when editing a delivery.
- `deliveryHighlightedProperties`: List<string>, nullable — Delivery property keys shown directly in the delivery list, on the delivery and on the delivery receipt.
- `goodsReceptionCompletedStatus`: string, nullable — A purchase order gets this status when all its lines are received, and the workflow for the status runs. Empty keeps the status unchanged.
- `goodsReceptionShipmentOrderStatusUpdate`: string, nullable — When goods reception completes for orders with PO reservations, update shipment OrderStatus to this value. Leave empty to disable.
- `goodsReceptionRunShipmentWorkflow`: boolean — Run workflow for shipments after goods reception OrderStatus update. Only applies if GoodsReceptionShipmentOrderStatusUpdate is configured.
- `goodsReceptionScanClearsScannedPrefilledQuantities`: boolean — When enabled, a scanned product in a goods reception counts from zero instead of from its prefilled expected quantity, and every scan adds one, while the lines not scanned keep theirs. Off by default: the expected quantities are kept and a scan only brings its line into view.
- `requireContentCheck`: string, nullable — When the content of a unit (pallet, carton) of a despatch advice must be checked, so the unit cannot be received as advised: No (the default, also when empty), ExternalSuppliers (every despatch advice that is no internal transfer) or All. With No the user chooses per unit.
- `receptionDeviationReasonCodes`: List<[`OmniumTranslationKeys`](OmniumTranslationKeys.md)>, nullable — The reasons a user picks from when a counted quantity of a unit of a despatch advice differs from the advised one. The ID is what the content row stores, and the text key is the name shown. Empty, the default, asks for no reason.
- `orderTypesWithAutomaticLineSplitting`: List<string>, nullable — List of order types where order lines will be automatically split when reservations exceed available quantity (e.g., during delivery creation or PO line splitting)
- `setEstimatedTimeOfArrivalFromPurchaseOrder`: boolean — When enabled, the RequestedDeliveryDate from the purchase order will be used as the EstimatedTimeOfArrival on deliveries created from the purchase order
- `recalculateAtpInBackgroundWhenCreatingDelivery`: boolean — When enabled, creating a delivery returns without waiting for the ATP recalculation of its SKUs and the update of the products' expected delivery dates. Both run in the background, so ATP and expected delivery dates are up to date a short while after the delivery is created. Off by default.
- `defaultClaimProjectTypeId`: string, nullable — Default project type ID used when creating claim projects from purchase orders
- `claimProjectTypeFilter`: string, nullable — Filter which project types are shown when creating claims from purchase orders. Values: empty (all), "Claim", or "Service".
- `allowedClaimProjectTypeIds`: List<string>, nullable — Project types a claim may be created with from a purchase order. Empty allows every project type.
- `disableAllocationForInternalTransferLineMarketIds`: List<string>, nullable — Market IDs where all lines added to internal transfers will have IsDisabledForAllocation set automatically.
- `useLowestAvailableCostPrice`: boolean — When enabled, lines added to a purchase order without a selected cost price list are priced at the lowest cost price valid at the requested delivery date (or now, if none is set), picking up ongoing and future campaign cost prices. Store-scoped cost prices keep precedence. Requires HasSeparateCostPrices and activated cost price lists. Ignored when a cost price list is selected on the order.
- `showPriceHistoryOnProductsTab`: boolean — Shows a chart icon next to the price on each row of the purchase order products tab that opens the price history modal (sales and cost prices; past, current, future and planned). Off by default.
- `defaultSupplierId`: string, nullable — Supplier pre-selected in the new purchase order dialog, so tenants buying from a single supplier do not have to pick one every time. The user can still change it before creating the order.
