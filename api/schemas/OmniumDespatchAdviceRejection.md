# OmniumDespatchAdviceRejection

Why a despatch advice was not taken in. Nothing was stored.

**Fields:**

- `error`: string, nullable — The reason, such as `TooLarge`, `PurchaseOrderNotFound`, `LinesOnOtherDelivery` or `AlreadyReceived`.
- `message`: string, nullable — The reason in words.
- `deliveryIds`: List<string>, nullable — The deliveries the rejection is about, such as the delivery the order lines are on.

**Used directly by endpoints in:**

- [Purchase Orders | Deliveries](../endpoints/purchase-orders/deliveries.md)
