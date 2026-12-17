# OmniumInventoryCountSession

A count session: one employee counting a part of an inventory count, such as one aisle

**Fields:**

- `id`: string, nullable — ID of the session, a short code that is unique within the count
- `name`: string, nullable — Name the employee gave the session, such as "Aisle 4"
- `userId`: string, nullable — ID of the user who started the session
- `userName`: string, nullable — Name of the user who started the session
- `created`: string (date-time) — Date and time the session was started
