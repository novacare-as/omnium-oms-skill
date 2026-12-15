# Reservations

Source: https://docs.omnium.no/docs/PurchaseOrders/purchase-order-reservations

> Learn how order lines are reserved against purchase orders, how reservations transfer to warehouse stock during goods reception, how internal transfers reserve stock in the warehouse they are sent from, and how to manage reservations via the API.

## How purchase order reservations work

When a customer places an order and the required stock is not available in a warehouse but is expected on an incoming purchase order, Omnium can allocate the order line to that purchase order. This is handled by the Available-to-Promise (ATP) system, which looks ahead at expected inventory from purchase orders and matches it to customer demand.

When an order line is allocated to a purchase order, the following properties are set on the order line:

| Property | Description |
| --- | --- |
| `IsAwaitingPurchaseOrder` | Set to `true` — indicates the line is waiting for goods from a purchase order |
| `ReservedInventoryPurchaseOrderId` | Reference to the purchase order |
| `ReservedInventoryPurchaseOrderLineId` | Reference to the specific purchase order line |
| `ReservedInventoryDeliveryId` | Reference to the expected delivery |
| `ExpectedDeliveryDate` | The date the goods are expected to arrive |
| `ReservedInventory` | Set to `true` — the line has a reservation |

At this point, the inventory is reserved against the purchase order, not against warehouse stock.

* * *

## Goods reception: reservation transfer

When goods reception is performed in Omnium, the system automatically transitions the reservation from the purchase order to the warehouse. This happens in two steps:

1.  **Inventory is increased** in the receiving warehouse based on the delivered quantity.
2.  **The purchase order reservation is released** — `IsAwaitingPurchaseOrder` and `ExpectedDeliveryDate` are cleared from the order line, and `ReservedInventory` remains `true`, now representing a reservation against warehouse stock.

After goods reception, the purchase order references (`ReservedInventoryPurchaseOrderId` and `ReservedInventoryPurchaseOrderLineId`) are kept on the order line for traceability and reporting purposes. The `IsAwaitingPurchaseOrder` flag is what differentiates an order line still waiting for purchase order goods from one that has already been received into the warehouse.

If [internal transfers for pickup warehouses](purchase-order-config.md#internal-transfers) are enabled and the order line has a pickup warehouse, the `IsAwaitingPurchaseOrder` flag is kept until the internal transfer is completed.

* * *

## Shipment and inventory reduction

When an order shipment is sent and reaches a status with the "Updating inventory" workflow step, the reserved inventory is reduced from the warehouse. At this point, the order line is already reserved against warehouse stock (not the purchase order), so the standard inventory reduction workflow applies.

The full lifecycle of a reservation is:

```
1. Order placed → ATP allocates to purchase order
   (IsAwaitingPurchaseOrder = true, reserved against PO)

2. Goods reception performed → reservation transfers
   (IsAwaitingPurchaseOrder = null, reserved against warehouse)

3. Shipment sent → inventory reduced
   (Reserved quantity reduced, warehouse stock decreased)
```

* * *

## Managing reservations via the API

If goods reception is handled in an external system (e.g., an ERP), the reservation transfer does not happen automatically in Omnium. In this scenario, you need to manage the transition yourself:

1.  **Update inventory** — ensure the warehouse inventory in Omnium is increased by the ERP integration when goods are received.
2.  **Clear the purchase order allocation** — remove the `IsAwaitingPurchaseOrder` flag from the order line via the API. This signals to Omnium that the order line should now allocate against warehouse stock.

If `IsAwaitingPurchaseOrder` is not cleared after external goods reception, the order line will remain allocated to the purchase order and will not be available for warehouse fulfillment, even if the inventory has been increased.

### Relevant order line properties

| Property | Type | API action |
| --- | --- | --- |
| `IsAwaitingPurchaseOrder` | bool? | Set to `null` or `false` to release the PO allocation |
| `ExpectedDeliveryDate` | DateTime? | Clear when the PO allocation is released |
| `ReservedInventoryPurchaseOrderId` | string | Can be kept for traceability or cleared |
| `ReservedInventoryPurchaseOrderLineId` | string | Can be kept for traceability or cleared |

* * *

## Partial deliveries

When a purchase order delivery only partially fulfills the expected quantity, Omnium handles this based on the `OrderTypesWithAutomaticLineSplitting` [configuration](purchase-order-config.md#delivery-settings). When enabled for an order type, Omnium automatically splits the order line so that the received portion can proceed to fulfillment while the remaining quantity stays allocated to the purchase order.

* * *

## Internal transfer reservations

An internal transfer is a purchase order that moves stock between your own warehouses. Its `SupplierWarehouseCode` is the warehouse the goods are sent from. By default, an internal transfer does not reserve stock in that warehouse, so the stock stays available to sales orders until the transfer's lines are added to a delivery. A sales order placed in the meantime can take stock the transfer needs, and either the transfer or the sales order ends up short.

To let internal transfers reserve stock in the source warehouse:

1.  Enable `ReservesSourceWarehouseInventory` on each purchase order status in which a transfer should hold its reservation. In the UI, open **Configuration → Settings → Products → Purchase orders**, select the **Purchase order statuses** tab, and enable **Reserves supplier warehouse inventory** on the status.
2.  Add the `IncreaseReservedInventoryInternalTransfers` workflow step to the status in which the reservation starts.
3.  Add the `RecalculateReservedInventoryInternalTransfers` workflow step, with `RunAfterOrderIsSaved` set to `true`, to statuses that end a transfer before its lines are added to a delivery, such as your canceled status.

Both workflow steps skip purchase orders without a `SupplierWarehouseCode`, so you can add them to statuses that your supplier purchase orders also use.

### Reserve stock when the transfer enters a status

When a transfer enters a status with the `IncreaseReservedInventoryInternalTransfers` step, Omnium reserves the open quantity of each line (`Quantity` minus `DeliveredQuantity` and `CanceledQuantity`) for the line's SKU in the source warehouse. The step does nothing if the status does not have `ReservesSourceWarehouseInventory` enabled.

The step adds to the reserved quantity each time it runs. If a transfer enters a status with the step twice, or passes through two statuses that both have it, the same quantity is reserved twice. Add the step to one status only, and recalculate the reserved inventory if a transfer enters that status again.

The reservation is not updated when the transfer changes after the step has run. Lines that are added, quantities that are changed and lines that are canceled are reflected in the reserved quantity only after a recalculation.

### Release the reservation when the delivery is created

When lines of the transfer are added to a delivery, Omnium takes their quantity (`Quantity` minus `CanceledQuantity`) out of the stock of the source warehouse. If the transfer is in a status with `ReservesSourceWarehouseInventory` enabled at that moment, the same quantity is also taken out of the reserved quantity, which releases the reservation.

If the transfer has moved to a status without the setting by then, the stock is reduced but the reservation is kept. Enable the setting on every status from the one that reserves up to the one in which you create the delivery.

### Recalculate the reservation

The `RecalculateReservedInventoryInternalTransfers` step recalculates the reserved inventory of every SKU on the transfer, in all warehouses. The recalculation counts open orders, as the [Recalculate Reserved Inventory](../Order/workflow-steps/inventory/recalculate-reserved-inventory.md) order workflow step does, and the open quantity of each internal transfer line in the source warehouse, as long as the transfer is in a status with `ReservesSourceWarehouseInventory` enabled and the line is not on a delivery yet. The order workflow step and the reserved inventory recalculation in the Inventory API count internal transfers the same way.

A transfer that is canceled before its lines are added to a delivery keeps its reservation until reserved inventory is recalculated. The recalculation reads purchase orders as they are saved, so set `RunAfterOrderIsSaved` to `true` on the step: a step that runs before the save still finds the transfer in the status it had, and keeps its reservation.

### Example

In this configuration, a transfer reserves stock when it is confirmed and keeps the reservation while it is in progress. The reservation is released when the lines are added to a delivery, or by the recalculation if the transfer is canceled first. The excerpt shows only the statuses involved. Keep your other statuses, such as `Completed`, in the list.

```
"PurchaseOrderSettings": {
  "PurchaseOrderStatuses": [
    {
      "Name": "New",
      "DisplayName": "New",
      "Order": 1,
      "WorkflowSteps": []
    },
    {
      "Name": "Confirmed",
      "DisplayName": "Confirmed",
      "Order": 2,
      "IsConfirmedStatus": true,
      "ReservesSourceWarehouseInventory": true,
      "WorkflowSteps": [
        {
          "Name": "IncreaseReservedInventoryInternalTransfers",
          "Active": true
        }
      ]
    },
    {
      "Name": "InProgress",
      "DisplayName": "In Progress",
      "Order": 3,
      "ReservesSourceWarehouseInventory": true,
      "WorkflowSteps": []
    },
    {
      "Name": "OrderCanceled",
      "DisplayName": "Canceled",
      "Order": 5,
      "IsCanceledStatus": true,
      "IsReadOnly": true,
      "WorkflowSteps": [
        {
          "Name": "RecalculateReservedInventoryInternalTransfers",
          "Active": true
        }
      ]
    }
  ]
}
```

Internal transfer reservations are also included in the [Reservation reconciliation](../Inventory/reservation-reconciliation.md) report and in the [Resolve over-reserved inventory](../configuration/scheduled-tasks/inventory/resolve-over-reserved-inventory.md) scheduled task.

### Related documentation

*   [Purchase order statuses](purchase-order-config.md#purchase-order-statuses) — status settings and the available workflow steps
*   [Deliveries](Deliveries.md) — how internal transfer deliveries move stock between warehouses
