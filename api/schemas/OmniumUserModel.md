# OmniumUserModel

The OmniumUserModel contains data about users in Omnium

**Fields:**

- `id`: string, nullable — User unique ID
- `externalIds`: List<[`OmniumExternalId`](OmniumExternalId.md)>, nullable — List of external user IDs. Could be ids from other SCIM providers
- `b2CId`: string, nullable — Azure B2C Id for user
- `roles`: List<string>, nullable — List of roles assigned to user
- `firstName`: string, nullable — User's first name
- `lastName`: string, nullable — User's last name
- `email`: string, nullable — User's contact email
- `phone`: string, nullable — User's phone number
- `projectTypes`: List<string>, nullable — Project types of interest to user
- `lastLogin`: string (date-time), nullable — Last time the user logged in to Omnium. Null if the user has never logged in.
- `imageUrl`: string, nullable — Url to user image
- `properties`: List<[`OmniumPropertyItem`](OmniumPropertyItem.md)>, nullable — Custom properties for user
- `multiEmployeeUser`: boolean — Set to true for users that are shared between multiple users. Each employee should have a pin code to identify itself.
- `requireEmployeePinInWeb`: boolean, nullable — On a shared login, Omnium also asks for an employee and their PIN, so the sales made there are attributed to the employee. Off, only the In-Store App asks for the PIN, and the sales made in Omnium are attributed to the login. Null on an update keeps the stored value.
- `employees`: List<[`OmniumEmployee`](OmniumEmployee.md)>, nullable, **deprecated** — No longer in use. The employees who sign in on a shared user are their own entity, managed in Omnium. The property stays so that existing clients can still read and write the model.

**Used directly by endpoints in:**

- [Users](../endpoints/users.md)
