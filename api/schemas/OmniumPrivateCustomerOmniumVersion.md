# OmniumPrivateCustomerOmniumVersion

A version of an object, with the object as it was in that version.

**Fields:**

- `created`: string (date-time) — When the version was created (UTC).
- `id`: string, nullable — The ID of the object.
- `type`: string, nullable — The type of the object.
- `createdBy`: string, nullable — The user who created the version.
- `versionId`: string, nullable — The ID of the version.
- `value`: [`OmniumPrivateCustomer`](OmniumPrivateCustomer.md)

**Used directly by endpoints in:**

- [Customers | B2C | Versions](../endpoints/customers/b2c-versions.md)
