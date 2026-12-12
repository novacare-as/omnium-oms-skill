# OmniumProjectChangeOrder

Project change order

**Fields:**

- `title`: string, nullable — Project part title
- `description`: string, nullable — Description of project part
- `status`: string, nullable — Project part status [Sent, Rejected, Approved, Cancelled]
- `id`: string, nullable — Project part unique identifier
- `tasks`: List<[`OmniumProjectTask`](OmniumProjectTask.md)>, nullable — Tasks for project part
- `properties`: List<[`OmniumPropertyItem`](OmniumPropertyItem.md)>, nullable — Custom properties
- `cartIds`: List<string>, nullable — Cart IDs connected to project part
- `created`: string (date-time) — Date created
- `modified`: string (date-time) — Date modified
- `transactions`: List<[`OmniumProjectTransaction`](OmniumProjectTransaction.md)>, nullable — Project part level transactions
- `transactionSummary`: [`OmniumProjectTransaction`](OmniumProjectTransaction.md)
- `approved`: string (date-time) — Approved date
- `approvedBy`: string, nullable — Approved by

**Used directly by endpoints in:**

- [Projects | Change orders](../endpoints/projects/change-orders.md)
