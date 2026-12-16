# OmniumBusinessCustomerPatchOptions

Options for patching many business customers

**Fields:**

- `createIfNotExists`: boolean — If true, a customer that does not exist is created from the patch. If false, it is skipped and listed in NotFoundIds.
- `exportCustomers`: boolean — If true, Omnium triggers the configured connectors to export the created and updated customers
