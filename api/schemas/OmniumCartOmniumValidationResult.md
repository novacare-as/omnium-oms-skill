# OmniumCartOmniumValidationResult

The result of a validation, with the validated value.

**Fields:**

- `isValidatedSuccessful`: boolean — When true, the validation found no errors.
- `validationErrors`: List<[`OmniumValidationError`](OmniumValidationError.md)>, nullable — The validation errors.
- `validationWarnings`: List<[`OmniumValidationError`](OmniumValidationError.md)>, nullable — The validation warnings.
- `validationMessage`: string, nullable — A message about the validation.
- `value`: [`OmniumCart`](OmniumCart.md)

**Used directly by endpoints in:**

- [Carts | Add](../endpoints/carts/add.md)
- [Carts | Checkout](../endpoints/carts/checkout.md)
- [Carts | Line Items](../endpoints/carts/line-items.md)
