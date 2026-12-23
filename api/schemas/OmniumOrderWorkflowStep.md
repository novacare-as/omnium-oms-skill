# OmniumOrderWorkflowStep

A workflow step of an order status.

**Fields:**

- `id`: string, nullable — Step ID (provided by Omnium)
- `index`: integer (int32) — Index (for sorting)
- `externalIds`: List<[`OmniumExternalId`](OmniumExternalId.md)>, nullable — List of external order IDs
- `description`: string, nullable — Description of the step (what should be done by users during this step)
- `acceptText`: string, nullable — Text on accept button (moving forward to the next step)
- `declineText`: string, nullable — Text on decline button (moving backwards to the previous step)
- `dateText`: string, nullable — Text describing a date input. User should be able to add date if this property has value.
- `current`: boolean — True if this step is the current workflow step
- `startDate`: string (date-time), nullable — Date the step was started
- `dateCompleted`: string (date-time), nullable — Date the step was completed (if null, the step was never completed)
- `hiddenFromCustomer`: boolean — If step should be hidden from customer
- `hiddenFromPartner`: boolean — If step should be hidden from partner
- `isCommentsDisabled`: boolean — If user should be able to enter comments on this step
- `name`: string, nullable — Workflow step name
- `active`: boolean — True if step should be run
- `runAfterOrderIsSaved`: boolean — True if step should run after order is saved
- `stopOnError`: boolean — If true, the workflow will continue if current step fails to execute
- `translateKey`: string, nullable — Translation key for workflow step name
- `connector`: string, nullable — Connector to use for workflow step
- `isInvisible`: boolean — True if result should not be shown in GUI
- `enabledForMarkets`: List<string>, nullable — List of markets where this workflow step should be enabled (all markets available if empty)
- `disabledForMarkets`: List<string>, nullable — List of market IDs where the workflow step should be disabled (overrides enabled property)
- `enabledForStores`: List<string>, nullable — List of storeIds where this workflow step should be enabled (all stores available if empty)
- `disabledForStores`: List<string>, nullable — List of storeIds where the workflow step should be disabled (overrides enabled property)
- `enabledForWarehouses`: List<string>, nullable — List of warehouses where this workflow step should be enabled (all warehouses available if empty)
- `disabledForWarehouses`: List<string>, nullable — List of warehouses where this workflow step should be disabled (overrides enabled property)
- `enabledForStoreRoles`: List<string>, nullable — List of store role IDs. The step runs for a shipment when its sender warehouse has at least one of these roles (all roles available if empty)
- `disabledForStoreRoles`: List<string>, nullable — List of store role IDs. The step does not run for a shipment when its sender warehouse has one of these roles (overrides enabled property)
- `enabledForUserRoles`: List<string>, nullable — List of user role IDs that can run this step from the "Run workflow" menu on the order page (all roles if empty). Only used for manual workflow steps.
- `enabledForShipmentOptions`: List<string>, nullable — List of shipmentOptionNames where this workflow step should be enabled (all shipmentOptions available if empty)
- `disabledForShipmentOptions`: List<string>, nullable — List of shipmentOptionNames where the workflow step should be disabled (overrides enabled property)
- `properties`: List<[`OmniumPropertyItem`](OmniumPropertyItem.md)>, nullable — Workflow step properties
- `workflowStepConditions`: List<[`OmniumOrderWorkflowStepCondition`](OmniumOrderWorkflowStepCondition.md)>, nullable — Workflow conditions
- `groupId`: string, nullable — When groupId is set, the step is 'converted' to a step group which can contain multiple steps. WorkflowGroups exist in a separate index.
- `connectorId`: string, nullable — Optional: Specific connector instance ID to use when multiple connectors of the same type exist
- `enabledForMarketGroups`: List<string>, nullable — List of market groups where this workflow step should be enabled (all market groups available if empty)
- `disabledForMarketGroups`: List<string>, nullable — List of market group IDs where the workflow step should be disabled (overrides enabled property)
- `enabledForStoreGroups`: List<string>, nullable — List of store group IDs where this workflow step should be enabled (all store groups available if empty)
- `disabledForStoreGroups`: List<string>, nullable — List of store group IDs where the workflow step should be disabled (overrides enabled property)
- `enabledForTags`: List<string>, nullable — List of order tags where the workflow step should be disabled (available if empty)
- `disabledForTags`: List<string>, nullable — List of order tags where the workflow step should be disabled (ovverides enabled property)
