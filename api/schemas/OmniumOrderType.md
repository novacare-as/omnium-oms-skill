# OmniumOrderType

An order type, with its order statuses and workflow steps.

**Fields:**

- `name`: string, nullable — Order type name (E.g. Online, ClickAndCollect, Pos, etc)
- `enableEdit`: boolean — Is order editable in GUI
- `enableCreateFromCart`: boolean — True if it is possible to create order type from cart
- `disableWorkflow`: boolean — Temporary disable workflow for order type
- `defaultOrderType`: boolean — True if order is default. Autofilter by default types in order list.
- `defaultExternalIdProvider`: string, nullable — External ID provider (Added to list of external IDs)
- `orderStatuses`: List<[`OmniumOrderStatus`](OmniumOrderStatus.md)>, nullable — List of available order statuses
- `deriveOrderStatusFromShipments`: boolean — When enabled, order head status is derived from the main status of the highest qualifying sort order tier based on shipment statuses
- `orderNumberType`: string, nullable — Key referencing a specific NumberOptions entry (by its Key field) for generating order numbers for this order type
- `splitCancelledOrderlinesToStatus`: string, nullable — If this property is set then cancelled order lines will automatically be split into a new shipment which will get the specified status
- `allowedClaimProjectTypeIds`: List<string>, nullable — Project types a claim may be created with from an order of this type. Empty allows every project type.

**Used directly by endpoints in:**

- [Settings](../endpoints/settings.md)
