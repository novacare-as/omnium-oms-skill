# OmniumShipmentTracking

Tracking for each package/colli. Used if shipping provider returns more than one trackinglink/number. Some providers does not support one tracking for shipment with multiple packages

**Fields:**

- `shipmentTrackingNumber`: string, nullable — Provider tracking number
- `shipmentTrackingLink`: string, nullable — Provider tracking link
- `shipmentLabelLink`: string, nullable — Link to Shipment label
- `printId`: string, nullable — The provider's print id of the package label, for providers that print each package label on its own. For PostNord, use it to fetch the label of the package from PostNord, for example as ZPL. Omnium sets it when it books the shipment. Like the tracking number, an order update or patch can also set it, so a client that sends the package back keeps it.
