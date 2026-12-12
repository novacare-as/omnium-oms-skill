# OmniumProjectSettings

Settings for projects.

**Fields:**

- `cancellationTypes`: List<[`OmniumTranslationKeys`](OmniumTranslationKeys.md)>, nullable — The reasons that users select when they cancel a project. When the list has reasons, a reason is required.
- `defaultCancellationType`: string, nullable — The cancellation reason that the UI selects first when a user cancels a project.
- `anonymizeDaysLimit`: integer (int32) — The number of days without changes after which Omnium anonymizes a project: it removes the customer, attachments, properties and comments, and deletes the project log. The scheduled task for obsolete projects does this. 0 means never.
- `defaultReturnStatus`: string, nullable — The status of new returns that are created from a project. Empty means New.
- `partnerRoles`: List<string>, nullable — The roles that users can give a partner on a project. An entry can be a translation key or plain text.
- `storeRoles`: List<string>, nullable — The roles that users can give an additional store on a project. An entry can be a translation key or plain text.
- `projectFacets`: List<[`OmniumProjectFacet`](OmniumProjectFacet.md)>, nullable — The filters on the project list.
- `defaultProperties`: List<[`OmniumDefaultPropertyItem`](OmniumDefaultPropertyItem.md)>, nullable — Properties that Omnium adds to a project when the project is created or its project type changes, if the project does not have them.
- `projectActions`: List<[`OmniumProjectAction`](OmniumProjectAction.md)>, nullable — Project actions
- `showProjectHours`: boolean, nullable — Shows the Hours tab on the project page, for registering time. A project type can still hide it in its own layout settings.
- `showProjectInvoices`: boolean, nullable — Shows the Invoices tab on the project page. A project type can still hide it in its own layout settings.
- `highlightedProperties`: List<string>, nullable — The property keys whose values show on each project in the project list.
- `useChatView`: boolean — Partner, internal and customer comments on the project page are shown as a chat conversation instead of a list.
- `commentSettings`: [`OmniumCommentSettings`](OmniumCommentSettings.md)
- `requireStoreIdsForAccess`: boolean, nullable — Users with access to only some stores don't see projects that have no store, in the project list, project search and project reports. When off, projects without a store are shown to all users. Users with access to all stores see every project either way.
- `hideMarketSelectorFromCreateProject`: boolean, nullable — Removes the Market field from the dialog that Create project opens, on the project list and in the project calendar.
- `hideMarketSelectorFromPrintProject`: boolean, nullable — Removes the Market field from the Print dialog on the project page. The field chooses which market's print templates to use.
- `isProjectIdSearchAllowed`: boolean, nullable — When enabled, users can search for projects by exact project ID or project number and view them in read-only mode, even without store access rights.
- `isProjectReturnSyncEnabled`: boolean, nullable — When enabled, modifying products on a project automatically updates the matching return line items so that the CreditReturn workflow step refunds the approved quantity (project Quantity minus CanceledQuantity).
- `isCancellationCodeFilterEnabled`: boolean, nullable — When enabled, the reason code dropdown on a claim's product lines only offers the order line cancellation types linked to the project type, directly or through a return type with the same id. A project type that nothing is linked to keeps the full list.
- `isSupplierAssortmentValidationEnabled`: boolean, nullable — When enabled, a claim gets a warning for each product that is outside the assortment of the supplier the claim goes to (the project's supplier, otherwise the product's main supplier).
- `tagSettings`: List<[`OmniumTagSettings`](OmniumTagSettings.md)>, nullable — The tags that users can set on projects.
- `useFileExplorer`: boolean, nullable — Internal attachments on the project page are shown in a file explorer with folders instead of a flat list.
- `datePlannerSettings`: List<[`OmniumDatePlannerSettings`](OmniumDatePlannerSettings.md)>, nullable — Date planner item types
