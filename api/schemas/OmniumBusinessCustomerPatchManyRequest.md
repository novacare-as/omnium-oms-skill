# OmniumBusinessCustomerPatchManyRequest

Request for patching many business customers

**Fields:**

- `customers`: List<[`OmniumBusinessCustomerPatch`](OmniumBusinessCustomerPatch.md)>, nullable — The patches to apply. Each patch must include a CustomerId. Only properties with a value are updated. Max 100.
- `options`: [`OmniumBusinessCustomerPatchOptions`](OmniumBusinessCustomerPatchOptions.md)

**Used directly by endpoints in:**

- [Customers | B2B](../endpoints/customers/b2b.md)
