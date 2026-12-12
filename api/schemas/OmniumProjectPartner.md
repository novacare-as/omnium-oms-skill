# OmniumProjectPartner

A partner on a project, for example a carpenter.

**Fields:**

- `id`: string, nullable — Partner ID (Omnium business customer)
- `name`: string, nullable — Partner name
- `address`: [`OmniumAddress`](OmniumAddress.md)
- `addresses`: List<[`OmniumAddress`](OmniumAddress.md)>, nullable — Partner addresses
- `email`: string, nullable — Partner email address
- `phone`: string, nullable — Partner phone number
- `contacts`: List<[`OmniumContactPerson`](OmniumContactPerson.md)>, nullable — Partner contact persons
- `role`: string, nullable — Partner role (E.g. Carpenter)
- `properties`: List<[`OmniumPropertyItem`](OmniumPropertyItem.md)>, nullable — Custom properties
