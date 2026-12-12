# OmniumProjectAction

An action that a step of a project workflow can run, such as a notification or an export of the project.

**Fields:**

- `id`: string, nullable — The ID of the action. A workflow step of a project type lists its actions by ID or by `Name`.
- `name`: string, nullable — The type of the action: Notification, CreditReturn, CreateReplacementOrder, CreateReplacementCart, CreateReplacementOrderFromCart, UpdateReturnStatus, ExportProject, ChangeProjectTypeAndStep or RefundRentalDeposit.
- `active`: boolean — Not in use.
- `groupName`: string, nullable — A group name for the action, shown in the list of project actions in the tenant settings.
- `stopOnError`: boolean — When ExportProject or ChangeProjectTypeAndStep fails, the project workflow stops and the later actions do not run. When off, a failed export is saved as a warning on the project.
- `translateKey`: string, nullable — The translation key for the name of the action, shown when a user changes the project status and in the workflow results.
- `connector`: string, nullable — The connector that the ExportProject action exports the project with.
- `isInvisible`: boolean — Leaves the action out of the list of actions that the dialog for a project status change shows.
- `continueOnError`: boolean — Not in use.
- `properties`: List<[`OmniumPropertyItem`](OmniumPropertyItem.md)>, nullable — Settings for the action. For example, UpdateReturnStatus reads `status`, ChangeProjectTypeAndStep reads the project type and step to move to, and ExportProject sends them to the connector.
