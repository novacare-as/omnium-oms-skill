# Shipment Lock

Source: https://docs.omnium.no/docs/Order/shipment-lock

> Lock a shipment against changes in the Omnium UI from your integration or a workflow step, and unlock it again.

A shipment with the property `IsLockedByWarehouse` set to `true` is locked in the Omnium UI. Use the lock when another system works on the shipment, for example a warehouse that has started to pick it, so that users in Omnium do not change the shipment while the other system has it.

You set and remove the lock yourself, through the API or with a workflow step. The [Ongoing](../plugins/WMS/Ongoing.md#shipment-lock) integration sets it automatically.

The shipment lock is not the same as [order locking](order-locking.md). Order locking rejects concurrent API requests for the same order with `409 Conflict`. The shipment lock stops users in the Omnium UI from changing one shipment.

## What the lock blocks

The lock applies to users in the Omnium UI, on the order page and on the **Shipments** tab of the order. On a locked shipment, users cannot:

*   Add, replace or cancel products
*   Edit lines, or move lines to another shipment
*   Split the shipment
*   Change the warehouse
*   Edit the shipment, its address or its shipping method
*   Delete the shipment

The shipment shows **Locked by the warehouse**. A blocked action shows a message that the shipment is locked and cannot be changed.

## What the lock does not block

*   **API requests.** Your integration can still change the shipment, its lines and its status.
*   **Workflow steps.** Workflows still run for the shipment, and automatic reallocation is not blocked.
*   **Status changes in the Omnium UI.** The status button on the shipment is still available, so a store can, for example, set a shipment that is ready for pickup to picked up.

The API does not check the lock. An integration that must respect a lock set by another system has to read `IsLockedByWarehouse` on the shipment before it changes the shipment.

## Lock a shipment through the API

Send `PATCH /api/OrderShipments/{orderId}` with the ID of the shipment and the property `IsLockedByWarehouse` with the value `true`:

```
PATCH /api/OrderShipments/ORD-104200
Content-Type: application/json
```

```json
[
  {
    "shipmentId": "1",
    "properties": [
      { "key": "IsLockedByWarehouse", "value": "true" }
    ]
  }
]
```

Omnium adds the property to the shipment, or replaces its value when the shipment has the property already. The other properties on the shipment are kept.

*   Write the key exactly as `IsLockedByWarehouse`. The value is read without regard to case, so `true` and `True` both lock the shipment.
*   Send the property without a `keyGroup`.
*   Use the ID of a shipment that is on the order. A `shipmentId` that is not on the order adds a new, empty shipment.

To lock several shipments on the same order, send one item for each shipment in the array.

## Unlock a shipment through the API

Send the same request with the value `false`:

```json
[
  {
    "shipmentId": "1",
    "properties": [
      { "key": "IsLockedByWarehouse", "value": "false" }
    ]
  }
]
```

The shipment keeps the property with the value `false`, and users can change the shipment again.

## Lock and unlock with a workflow step

Use the [Add properties to shipment](workflow-steps/shipments/add-properties-to-shipment.md) workflow step to lock a shipment when it reaches a status:

1.  Add the step to the status where the other system takes over the shipment, with the property `IsLockedByWarehouse` and the value `true`.
2.  Add the step to the status where users may change the shipment again, with the property `IsLockedByWarehouse` and the value `false`.

When the workflow runs for a shipment, only that shipment is locked or unlocked. When the workflow runs for the whole order, every shipment on the order is locked or unlocked.

## Unlock a shipment in the Omnium UI

A user with administer access to the order page can unlock a locked shipment, for example when a lock was set by mistake:

1.  Open the order.
2.  Open the menu on the shipment, on the order page or on the **Shipments** tab.
3.  Select **Unlock shipment**, and confirm.

Omnium sets `IsLockedByWarehouse` to `false` and saves the order. The order log shows who unlocked the shipment, with event operation `217102`. The user must also have access to the order. A user who is limited to some stores cannot unlock a shipment on an order from another store.

**Unlock shipment** is only shown on a locked shipment, and only to users with administer access.

An unlock does not stop the system that set the lock from setting it again. Ongoing, for example, locks the shipment again the next time it reports a lock status for the shipment.

## Locked shipments and Ongoing

With **Update exported orders** turned on, Omnium does not send changes to a locked shipment to Ongoing. This also applies to a lock that you set through the API or a workflow step. See [Ongoing](../plugins/WMS/Ongoing.md#update-exported-orders).

## Related

*   [Order locking](order-locking.md) - How Omnium handles concurrent writes to the same order
*   [Pick lists](order-pick-lists.md) - Shipments on a pick list can be locked with the `IsLockShipmentsOnPickList` order setting
*   [Add properties to shipment](workflow-steps/shipments/add-properties-to-shipment.md) - The workflow step that sets the lock
