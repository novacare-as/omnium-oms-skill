# Add Properties to Shipment

Source: https://docs.omnium.no/docs/Order/workflow-steps/shipments/add-properties-to-shipment

> Add or replace properties on a shipment when the workflow runs, with optional run-time values such as the current time.

## Overview

The **Add properties to shipment** step puts the properties configured on the step onto the shipment the workflow runs for. When the workflow runs for the whole order, every shipment on the order gets the properties. A property that the shipment has already is replaced.

A value can contain placeholders, so a step can record run-time values, for example when a shipment became ready for pickup.

## Identifier

| Property | Value |
| --- | --- |
| **Key** | `AddPropertiesToShipment` |
| **Group** | Shipments |
| **Applicable Statuses** | New, Confirmed, InProgress, OnHold, PackingInProcess, PackedAndReady, ReadyForPickup, PickedUp, Ship, PartiallyShipped, InTransit, Completed, OrderCanceled, Returned |

## Configuration Properties

Add the properties to put on the shipment on the **Properties** tab of the step. Each property is copied to the shipment:

| Property | Description |
| --- | --- |
| Key | The key of the shipment property. A property without a key is ignored |
| Value | The value. Can contain [placeholders](add-properties-to-shipment.md#placeholders) |
| Value type | Copied to the shipment property, so a property typed as a date is shown as a date where shipment properties are shown |
| Key group | Copied to the shipment property |

### Placeholders

Write a placeholder as `{Name}` or `{Name:format}`. Placeholder names are matched without regard to case, and text around a placeholder is kept, so `Picked {Now:dd.MM}` is a valid value.

| Placeholder | Value |
| --- | --- |
| `{Now}` or `{UtcNow}` | The time the step ran, in UTC, for example `2026-10-21T08:15:30Z` |
| `{Now:format}` | The time the step ran, in UTC, in a .NET date format, for example `{Now:yyyy-MM-dd HH:mm}` |
| `{Today}` | The date the step ran, in UTC, for example `2026-10-21`. `{Today:format}` takes a .NET date format |
| `{OrderId}` | The ID of the order |
| `{ShipmentId}` | The ID of the shipment the step runs for. Empty when the step runs for the whole order |

All properties written by one run of the step get the same time.

## Behavior

### What It Does

1.  Reads the properties on the step. Properties without a key are skipped.
2.  Identifies shipments to process:
    *   Uses the current shipment if at shipment level
    *   Uses all shipments if at order level
3.  For each shipment and property:
    *   Replaces the placeholders in the value
    *   Adds the property, or replaces the value of a property with the same key
4.  Adds event operation `111106` (WorkflowAddedPropertiesToShipment) to the order, with the properties it wrote

### Prerequisites

*   At least one property with a key on the **Properties** tab of the step
*   At least one shipment on the order

### Side Effects

*   Shipment properties added or updated
*   Event `111106` on the order

## Business Cases

### When to Use

*   **Timestamps**: Record when a shipment passed a point in the flow
*   **Shipment lock**: Lock a shipment in the Omnium UI when another system takes it over, and unlock it later. See [Shipment Lock](../../shipment-lock.md)
*   **Markers for integrations**: Put a value on the shipment that an integration or a later step reads

### Example Scenarios

**Scenario 1: Ready for pickup time** Add the step to the `ReadyForPickup` status with `ReadyForPickupDate` = `{Now}`. The shipment gets the time it became ready for pickup.

**Scenario 2: Lock the shipment** Add the step to the status where the warehouse takes over the shipment with `IsLockedByWarehouse` = `true`, and to a later status with `IsLockedByWarehouse` = `false`. Users cannot change the shipment in the Omnium UI between the two statuses.

**Scenario 3: Unknown placeholder** A value contains `{Tomorrow}`. The value is stored as written, and the step returns a warning that names the known placeholders.

**Scenario 4: Invalid date format** A value contains a date format that is not valid. The placeholder is stored as written, and the step returns a warning.

## Error Handling

| Condition | Result |
| --- | --- |
| No properties with a key on the step | Error. The message tells you to add the properties on the **Properties** tab |
| No shipments on the order | Warning. No properties are added |
| Unknown placeholder or invalid date format | Warning. The other properties are still written |
| Properties written | Success |

## Related Steps

*   [Enrich Shipments with Properties](enrich-shipments-with-properties-from-shipment-option.md) - Copies properties from the shipment option to the shipment
*   [Update Shipment Status](update-shipment-status.md) - Updates the shipment status
