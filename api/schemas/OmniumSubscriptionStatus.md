# OmniumSubscriptionStatus

A status of a subscription, with the workflow steps that run for the status.

**Fields:**

- `name`: string, nullable — The name of the status, stored on the subscription.
- `displayName`: string, nullable — The name shown for the status in Omnium.
- `order`: integer (int32) — The sort order of the status.
- `translateKey`: string, nullable — The translation key for the status text.
- `workflowSteps`: List<[`OmniumOrderWorkflowStep`](OmniumOrderWorkflowStep.md)>, nullable — The workflow steps that run when a subscription gets this status. Only the active steps that are available for the market of the subscription run.
- `properties`: List<[`OmniumPropertyItem`](OmniumPropertyItem.md)>, nullable — Custom properties of the status.
