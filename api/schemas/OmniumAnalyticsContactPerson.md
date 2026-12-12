# OmniumAnalyticsContactPerson

The contact person on an analytics order line.

**Fields:**

- `firstName`: string, nullable — First name
- `lastName`: string, nullable — Last name
- `phone`: string, nullable — Phone number
- `email`: string, nullable — Email address
- `roles`: List<string>, nullable — Roles in company
- `role`: string, nullable, **deprecated** — Role in company (deprecated - use Roles instead for multiple roles support)
- `privateCustomerId`: string, nullable — Private customer ID og the contact person (if ContactPerson is a registered customer)
