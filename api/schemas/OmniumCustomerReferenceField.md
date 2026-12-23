# OmniumCustomerReferenceField

A field of the customer reference dialog in the in-store app.

**Fields:**

- `key`: string, nullable — `CustomerReference` fills the order's customer reference and `InvoiceComment` its invoice comment. Any other key is stored as an order property with that key.
- `name`: string, nullable — The label the in-store app shows for the field.
- `isRequired`: boolean — Whether the field must be filled in for every business customer. A customer that requires a customer reference also requires the `CustomerReference` field.
