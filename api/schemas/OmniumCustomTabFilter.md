# OmniumCustomTabFilter

A tab on the Click & Collect page that shows a filtered set of orders.

**Fields:**

- `tabName`: string, nullable — The name of the tab.
- `filterTags`: List<string>, nullable — The order tags that the tab filters on.
- `view`: string, nullable — Which click and collect view renders this tab: "byOrders" or "byOrderLines". Null/empty falls back to the global ClickAndCollectSettings.Version.
- `orderTypes`: List<string>, nullable — Order types shown in this tab. Null/empty falls back to ClickAndCollect.
- `shippingMethodNames`: List<string>, nullable — Restricts the tab to orders with a shipment matching one of these shipping method names.
- `defaultStatuses`: List<string>, nullable — Statuses preselected in the tab's status filter. Employees can still change the selection.
- `excludedTags`: List<string>, nullable — Orders carrying any of these tags are hidden from the tab, enabling an "everything else" tab.
