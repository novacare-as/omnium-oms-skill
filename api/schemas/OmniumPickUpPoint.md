# OmniumPickUpPoint

A pickup point from a shipping provider.

**Fields:**

- `servicePointId`: string, nullable — The ID of the pickup point at the shipping provider.
- `name`: string, nullable — The name of the pickup point.
- `routeDistance`: integer (int32) — The route distance to the pickup point, as the shipping provider gives it.
- `routingCode`: string, nullable — The routing code of the pickup point, as the shipping provider gives it.
- `visitingAddress`: [`OmniumVisitingaddress`](OmniumVisitingaddress.md)
- `deliveryAddress`: [`OmniumDeliveryaddress`](OmniumDeliveryaddress.md)
- `coordinate`: [`OmniumCoordinate`](OmniumCoordinate.md)
- `openingHours`: List<[`OmniumOpeninghour`](OmniumOpeninghour.md)>, nullable — The opening hours of the pickup point.
