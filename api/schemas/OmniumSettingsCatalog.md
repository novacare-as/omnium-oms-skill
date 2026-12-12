# OmniumSettingsCatalog

What a tenant can configure: the workflow steps with the properties each step reads, the scheduled tasks, the
payment providers with the operations they support, and the connectors Omnium has for each implementation.
The catalog describes the code Omnium runs, so it is the same for every tenant.

**Fields:**

- `orderWorkflowSteps`: List<[`OmniumWorkflowStepDefinition`](OmniumWorkflowStepDefinition.md)>, nullable — The workflow steps an order status can run. The name is the value of a workflow step name in the order type settings.
- `returnWorkflowSteps`: List<[`OmniumWorkflowStepDefinition`](OmniumWorkflowStepDefinition.md)>, nullable — The workflow steps a return status can run.
- `purchaseOrderWorkflowSteps`: List<[`OmniumWorkflowStepDefinition`](OmniumWorkflowStepDefinition.md)>, nullable — The workflow steps a purchase order status can run.
- `campaignWorkflowSteps`: List<[`OmniumWorkflowStepDefinition`](OmniumWorkflowStepDefinition.md)>, nullable — The workflow steps a campaign status can run.
- `projectWorkflowSteps`: List<string>, nullable — The names of the workflow steps a project status can run.
- `scheduledTasks`: List<[`OmniumScheduledTaskType`](OmniumScheduledTaskType.md)>, nullable — The scheduled tasks a tenant can add to its scheduled task settings.
- `paymentProviders`: List<[`OmniumPaymentProviderCapabilities`](OmniumPaymentProviderCapabilities.md)>, nullable — The payment providers, by the key a payment type names in its provider name, with the operations each supports.
- `connectorImplementations`: List<[`OmniumConnectorImplementation`](OmniumConnectorImplementation.md)>, nullable — For each connector implementation, the connector names Omnium has an implementation for.

**Used directly by endpoints in:**

- [Settings](../endpoints/settings.md)
