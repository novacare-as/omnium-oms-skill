# Returns

Source: https://docs.omnium.no/docs/plugins/Marketplace/ChannelEngine/returns

> Create returns from the marketplace in Omnium and report returns to Channel Engine.

## Returns from the marketplace

At the end of every order import, the connector reads the marketplace returns that are not acknowledged in Channel Engine and that are up to 30 days old.

1.  A return is created on the Omnium order, with the quantity of each line that can still be returned. It is created in the return status set in `ReturnStatus`, or the first return status of the tenant, and the return workflow runs as for any other return.
2.  The return is stamped with the Channel Engine return id as `ChannelEngineReturnId` and acknowledged in Channel Engine with the Omnium return id as the merchant return number.

The marketplace refunds the buyer, so Omnium credits nothing. What happens at each return status is up to the return workflow you configure. See [Return configuration](../../../Order/Returns/return-config.md).

A return whose lines are all fulfilled by the marketplace is skipped and acknowledged. A return for units that are not delivered yet in Omnium waits until they are delivered. If some lines of a return cannot be matched to the order, the return is created for the lines that match and the order gets the event `Return lines not matched`.

## Reporting returns to Channel Engine

Returns are reported by the [Export Order](../../../Order/Returns/return-workflow-steps/export/export-order.md) return workflow step with `Connector` set to `channelengine`.

| Return | What is sent |
| --- | --- |
| A marketplace return, stamped with `ChannelEngineReturnId` | The return is marked as received in Channel Engine, with the accepted and the rejected quantity of each product. Channel Engine accepts this once, so it is recorded on the return. Attach the step to the return status where the goods have arrived |
| Any other return on an order imported from Channel Engine | The buyer brought the goods to you, so the return is posted as a merchant return with the Omnium return id as the merchant return number. The reason is the step property `ReturnReason` |

`ReturnReason` is one of `PRODUCT_DEFECT`, `PRODUCT_UNSATISFACTORY`, `WRONG_PRODUCT`, `TOO_MANY_PRODUCTS`, `REFUSED`, `REFUSED_DAMAGED`, `WRONG_ADDRESS`, `NOT_COLLECTED`, `WRONG_SIZE` or `OTHER` (default).
