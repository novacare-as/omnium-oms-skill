# OmniumProductStatus

A status that a product can have, with the workflow steps that run for products in the status. When the tenant
has no product statuses, Omnium uses its default statuses.

**Fields:**

- `name`: string, nullable — Product status name
- `displayName`: string, nullable — Alternative product status name
- `order`: integer (int32) — Status sort order index
- `workflowSteps`: List<[`OmniumProductWorkflowStep`](OmniumProductWorkflowStep.md)>, nullable — Workflow steps to run
- `translateKey`: string, nullable — Translation key for product status
- `properties`: List<[`OmniumPropertyItem`](OmniumPropertyItem.md)>, nullable — Custom properties
