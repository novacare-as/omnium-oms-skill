# OmniumValidationError

An error or a warning from a validation.

**Fields:**

- `message`: string, nullable — The error message.
- `translateKey`: string, nullable — The localization resource key of the message.
- `errorCode`: string, nullable — Stable, machine-readable code identifying the validation error (e.g. "ProductNotActive", "InsufficientInventory"). Use this to branch on the error programmatically instead of parsing Omnium.Public.Validation.Models.OmniumValidationError.Message. This is the recommended field for integrations; prefer it over Omnium.Public.Validation.Models.OmniumValidationError.TranslateKey, which is a localization resource key and not a stable contract.
- `validationType`: string, nullable — The type of the validation that reported the error.
- `referenceId`: string, nullable — The ID of the object that the error refers to.
