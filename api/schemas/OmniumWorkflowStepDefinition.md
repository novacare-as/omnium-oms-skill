# OmniumWorkflowStepDefinition

A workflow step a status can run, and the properties the step reads.

**Fields:**

- `name`: string, nullable — The name of the step, as a workflow step in the settings names it.
- `displayName`: string, nullable — The English name the backoffice shows.
- `description`: string, nullable — What the step does.
- `group`: string, nullable — The group the backoffice shows the step in.
- `statuses`: List<string>, nullable — The order statuses the step is meant for, when the step names them.
- `priority`: integer (int32), nullable — The position of the step in the backoffice list.
- `isHidden`: boolean — True when the backoffice does not offer the step.
- `properties`: List<[`OmniumDefaultPropertyItem`](OmniumDefaultPropertyItem.md)>, nullable — The properties the step declares, with their value type and description. A step can read properties that it does not declare.
