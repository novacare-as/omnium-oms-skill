# OmniumOrderWorkflowStepCondition

A condition that decides whether a workflow step runs.

**Fields:**

- `type`: string, nullable — The type of the condition. IsActionResultErrors: the step runs only when an earlier step in the workflow has an error. IsActionResultWarnings: the step runs only when an earlier step has a warning. IsActionResultSuccess: the step runs only when all earlier steps have the status success or warning.
