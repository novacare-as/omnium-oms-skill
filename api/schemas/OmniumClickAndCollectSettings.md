# OmniumClickAndCollectSettings

Deadlines and reminders for click and collect orders.

**Fields:**

- `storePickLimit`: string — How long the store has to pick a new order, counted in the opening hours of the store from when the order is received. 00:00 means no deadline. A store with its own pick limits uses those limits.
- `customerPickupDeadlineLimit`: string — How long the customer has to collect the order, counted from when the workflow sets the order ready for pickup, or else from when the order is received. 00:00 means no deadline. A store with its own pick limits uses those limits.
- `customerReminderBeforeExpirationLimit`: string — How long before the pickup deadline Omnium sends the late pickup reminder to the customer. 0 sends the reminder at the deadline.
- `employeeReminderBeforeExpirationLimit`: string — How long before the pick deadline Omnium tells the store employees that the order is not picked. The notification waits until the store is open. 0 sends the notification at the deadline.
- `version`: string, nullable — How the Click and Collect page lists orders: By orders, or By order lines with paging, pick list and single-order prints and direct print. Custom tabs set to Use global setting use this view too.
- `customFields`: List<[`OmniumCustomField`](OmniumCustomField.md)>, nullable — Order line fields
- `customTabFilters`: List<[`OmniumCustomTabFilter`](OmniumCustomTabFilter.md)>, nullable — Custom tabs
- `highlightedProperties`: List<string>, nullable — Highlighted properties
- `defaultExtendedPickLimit`: string — How much Extend pick limit in the By order lines view adds to the store pick deadline, in opening hours. The order is set to Picking postponed. A store with its own pick limits uses its own.
- `transitLimit`: string, nullable — Orders with the status Transit, or a shipment in Transit, that were created longer ago than this are handled by the task: their transit lines are cancelled. Write days.hours:minutes:seconds. Empty means 30 days; 0 means at once.
- `expiredOrderStatuses`: Dictionary<string, string>, nullable — Order status the expiry task moves orders/shipments to per exceeded limit, keyed by ClickAndCollectOrderConstants.ExceedingStoreLimit / ExceedingCustomerLimit / ExceedingTransitLimit. Missing or blank entries fall back to Expired / NotCollected / Expired.
- `maxExpiryAgeDays`: integer (int32), nullable — How many days back the expiry task looks. A pick or pickup deadline that passed longer ago than this, and a transit order created longer ago than this, are ignored, so setting the deadlines on a tenant with a backlog cannot cancel years of old orders in one run. Null or non-positive falls back to 90 days.
- `isDirectPrintConfigured`: boolean, nullable — Adds Direct print to the Print menu in the By order lines view, and replaces Ready for pickup with Ready for pickup - autoprint. The standard order PDF goes to the store's printer through the print connector. Also offers the print as a notification attachment.
- `clickAndCollectBarcodePrefix`: string, nullable — When set, the barcode is this prefix followed by the order ID instead of the order number. Applies to {BARCODE} in all order and cart templates, not only Click and Collect.
- `isUsePickupCode`: boolean, nullable — Shows the pickup code on the Click and Collect prints and the order PDF. {PICKUP_CODE} in email and SMS is filled in either way.
- `pickupCodeLength`: integer (int32), nullable — Number of trailing order-number characters used as the customer pickup code. Null or non-positive falls back to 4. Longer codes reduce same-day collisions in high-volume stores.
- `defaultPageSize`: integer (int32), nullable — How many lines the By order lines view shows per page. Empty means 20. The By orders view always loads 20 at a time with Load more.
- `orderPrintTemplate`: string, nullable — The layout of Print > Single orders in the By order lines view and of the Click and Collect print on the order page. Ark and CustomPickList are layouts made for specific customers. Direct print always uses the standard PDF.
- `picklistPrintTemplate`: string, nullable — The layout of Print > Pick list in the By order lines view. CustomPickList only works together with the CustomPickList single-order layout.
