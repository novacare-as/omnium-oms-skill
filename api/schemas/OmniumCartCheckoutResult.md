# OmniumCartCheckoutResult

Result of a cart checkout operation. Contains validation information
and, on success, the created order.

**Fields:**

- `isValidatedSuccessful`: boolean — When true, the validation found no errors.
- `validationErrors`: List<[`OmniumValidationError`](OmniumValidationError.md)>, nullable — The validation errors.
- `validationWarnings`: List<[`OmniumValidationError`](OmniumValidationError.md)>, nullable — The validation warnings.
- `validationMessage`: string, nullable — A message about the validation.
- `value`: [`OmniumOrder`](OmniumOrder.md)
- `patchResult`: [`OmniumOrderPatchUpdateResult`](OmniumOrderPatchUpdateResult.md)

**Used directly by endpoints in:**

- [Carts | Checkout](../endpoints/carts/checkout.md)
