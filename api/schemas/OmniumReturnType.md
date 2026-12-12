# OmniumReturnType

A reason for a return.

**Fields:**

- `id`: string, nullable — The ID of the return type.
- `translationKey`: string, nullable — The translation key for the text of the return type.
- `updateInventory`: boolean, nullable — When true, returned lines of this type go back in stock.
- `isPriorityInventory`: boolean, nullable — When true, the units a return of this type puts back in stock are marked as priority inventory, so allocation sells them first. Applied by the return workflow's Update inventory step.
- `returnTypeCharges`: List<[`OmniumReturnTypeCharge`](OmniumReturnTypeCharge.md)>, nullable — The amount that the customer pays for a return of this type, per currency. The return dialog uses the charge in the billing currency of the order. No charge in that currency means 0.
- `projectTypeId`: string, nullable — The project type that the return type is linked to. When `ProjectSettings.IsCancellationCodeFilterEnabled` is on, claims of this project type offer the order line cancellation type with the same ID as the return type.
