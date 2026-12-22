# Shipments and cancelations

Source: https://docs.omnium.no/docs/plugins/Marketplace/ChannelEngine/shipments-and-cancelations

> Post shipments and cancelations to Channel Engine, and apply cancel requests and enforced cancelations.

Shipments and cancelations are posted by the [Export Order](../../../Order/workflow-steps/export/export-order.md) workflow step with `Connector` set to `channelengine`. Only orders that were imported from Channel Engine are exported. For any other order the step reports that the order was not imported from Channel Engine.

```json
{
  "Name": "ExportOrder",
  "Connector": "channelengine",
  "Properties": [
    { "Key": "ExportType", "Value": "Shipment" }
  ]
}
```

| Step property | Values | Description |
| --- | --- | --- |
| `ExportType` | `Shipment` (default), `Cancellation` | `Shipment` posts the shipment of the step, typically on the status where the order is shipped. `Cancellation` posts what the order has canceled since the last time, typically on a canceled status |
| `CancellationReasonCode` | `NOT_IN_STOCK` (default), `DAMAGED`, `INCOMPLETE`, `CLIENT_CANCELLED`, `INVALID_ADDRESS`, `OTHER` | The reason Channel Engine is given for a cancelation, for a line whose cancel reason is not one Channel Engine accepts |

## Shipment

*   The shipment is posted with the merchant shipment number `{orderNumber}-{shipmentId}`, the tracking number and link, the shipping method and the ship date.
*   Cancelled units are left out, as are lines the marketplace fulfils itself and lines that were added in Omnium to an order that carries Channel Engine line ids. If nothing is left, nothing is posted.
*   Before a shipment is posted, the canceled quantities that Channel Engine has not been told of are posted first. If that fails, the shipment is still posted and the order gets the warning `Cancelations not sent to ChannelEngine`. The warning is removed by the next send that succeeds.
*   Posting the same shipment again is treated as already posted.
*   With `UseStockLocations`, the shipment carries the stock location that the shipment's warehouse is mapped to.

## Cancelation

A `Cancellation` step posts the quantities the order has canceled that Channel Engine has not been told of. Each cancelation is sent once.

## Cancel requests and enforced cancelations

At the end of every order import, the connector polls Channel Engine for two kinds of cancelations on orders it has imported. Both look back 3 days, and applying a cancelation twice has no effect.

*   **Cancel requests** — orders the customer has asked to cancel. Omnium cancels the quantities it still can and confirms the request to Channel Engine with a cancelation of its own. If part of the request cannot be canceled because it was delivered, the order gets the event `Cancel request not met`, and the request has to be answered in Channel Engine.
*   **Enforced cancelations** — cancelations the marketplace made. Omnium cancels the quantities it still can. Nothing is posted back, as Channel Engine already knows. The id of the cancelation is kept on the order so it is applied once.

Delivered units cannot be canceled, so only the rest is. The cancelation goes through the order's cancelation process, so the workflow of the order and its ERP and WMS exports run as for any other cancelation. No notification is sent, as the marketplace tells its own customer.
