# OmniumProductWorkflowStep

A step of the workflow that runs for a product in a product status.

**Fields:**

- `name`: string, nullable — Workflow step name
- `active`: boolean — True if step should be run
- `runAfterProductIsSaved`: boolean — True if step should run after product is saved
- `stopOnError`: boolean — If true, the workflow will continue if current step fails to execute
- `translateKey`: string, nullable — Translation key for workflow step name
- `connector`: string, nullable — Connector to use for workflow step
- `isInvisible`: boolean — True if result should not be shown in GUI
- `enabledForMarkets`: List<string>, nullable — List of markets where this workflow step should be enabled (all markets available if empty)
- `disabledForMarkets`: List<string>, nullable — List of market IDs where the workflow step should be disabled (overrides enabled property)
