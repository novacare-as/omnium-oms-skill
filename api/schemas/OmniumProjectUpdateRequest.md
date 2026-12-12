# OmniumProjectUpdateRequest

Class used for updating projects

**Fields:**

- `id`: string, nullable — Unique Project ID. Is set by Omnium.
- `projectNumber`: string, nullable — Project number
- `externalReference`: string, nullable — An external reference to project (optional)
- `name`: string, nullable — Project name
- `publicUrl`: string, nullable — URL to public project website
- `storeId`: string, nullable — Store handling the project
- `customer`: [`OmniumProjectCustomer`](OmniumProjectCustomer.md)
- `storeContact`: [`OmniumContactPerson`](OmniumContactPerson.md)
- `contactPersons`: List<[`OmniumContactPerson`](OmniumContactPerson.md)>, nullable — Contact persons
- `partner`: [`OmniumBusinessCustomer`](OmniumBusinessCustomer.md)
- `partners`: List<[`OmniumProjectPartner`](OmniumProjectPartner.md)>, nullable — Project partners (used if project type supports multiple partners)
- `formData`: List<[`OmniumProjectFormEntry`](OmniumProjectFormEntry.md)>, nullable — Custom project data (e.g. from at public form)
- `externalIds`: List<[`OmniumExternalId`](OmniumExternalId.md)>, nullable — List of external project IDs
- `addresses`: List<[`OmniumAddress`](OmniumAddress.md)>, nullable — Project addresses
- `projectValue`: number (decimal), nullable — Project value
- `projectParts`: List<[`OmniumProjectPart`](OmniumProjectPart.md)>, nullable — Project parts
- `transactions`: List<[`OmniumProjectTransaction`](OmniumProjectTransaction.md)>, nullable — Project transactions
- `changeOrders`: List<[`OmniumProjectChangeOrder`](OmniumProjectChangeOrder.md)>, nullable — Project change orders
- `stores`: List<[`OmniumProjectStore`](OmniumProjectStore.md)>, nullable — Additional stores with access to project
- `cancellationCode`: string, nullable — Cancellation code (should correspond to cancellation reasons in settings)
- `cancellationReason`: string, nullable — Custom cancellation reason (free text)
- `deadline`: string (date-time), nullable — Deadline based on current workflow step (UTC)
- `tags`: List<string>, nullable — Project tags
- `products`: List<[`OmniumProjectProductReference`](OmniumProjectProductReference.md)>, nullable — Products associated with the project

**Used directly by endpoints in:**

- [Projects](../endpoints/projects.md)
