# OmniumProjectQueryRequest

Request model for the paginated project Query endpoint (POST /api/Projects/Query). Inherits all
project filter fields from Omnium.Public.Projects.Query.OmniumProjectQueryRequestBase; adds pagination controls.

For bulk extraction (full syncs, exports), use Omnium.Public.Projects.Query.OmniumProjectScrollQueryRequest
with the scroll endpoint instead.

**Fields:**

- `sort`: List<[`OmniumSortField`](OmniumSortField.md)>, nullable — Sort fields in priority order. Each entry specifies a field name and direction ("asc" or "desc"). Available field names are entity-specific (e.g. "price", "name", "modified" for products).
- `searchText`: string, nullable — Free-text search across project fields. Max 300 characters.
- `projectId`: string, nullable — Filter by project ID.
- `projectNumber`: string, nullable — Filter by project number.
- `projectTypeIds`: List<string>, nullable — Filter by project type IDs.
- `statuses`: List<string>, nullable — Filter by statuses (E.g. New, Completed, WorkflowCompleted, CancelledByCustomer etc).
- `active`: boolean — Return only active projects.
- `isUrgent`: boolean — Return only projects with expired workflow steps (urgent).
- `storeIds`: List<string>, nullable — Filter by store IDs. Stores that the API user does not have access to are ignored. No projects are returned when the API user has access to none of them.
- `storeContact`: string, nullable — Filter by store contact.
- `stepName`: string, nullable — Filter by current step name.
- `stepIds`: List<string>, nullable — Filter by current step IDs.
- `customerId`: string, nullable — Filter by customer ID.
- `customerName`: string, nullable — Filter by customer name.
- `email`: string, nullable — Filter by customer email address.
- `phone`: string, nullable — Filter by customer phone number.
- `postalCode`: string, nullable — Filter by customer postal code.
- `city`: string, nullable — Filter by customer city.
- `addressFilter`: [`OmniumAddressSearchRequest`](OmniumAddressSearchRequest.md)
- `contactPersonEmails`: List<string>, nullable — Filter by contact person email addresses.
- `contactPersonPhones`: List<string>, nullable — Filter by contact person phone numbers.
- `partnerId`: string, nullable — Filter by partner ID.
- `partnerName`: string, nullable — Filter by partner name.
- `rejectedPartnerIds`: List<string>, nullable — Return only projects rejected by these partner IDs.
- `excludeRejectedPartnerIds`: List<string>, nullable — Exclude projects rejected by these partner IDs.
- `externalIds`: List<string>, nullable — Filter by external IDs.
- `externalIdsProvider`: string, nullable — Match Omnium.Public.Projects.Query.OmniumProjectQueryRequestBase.ExternalIds only for this provider.
- `tags`: List<string>, nullable — Filter by tags.
- `excludeTags`: List<string>, nullable — Exclude projects carrying any of these tags.
- `formEntries`: List<[`OmniumProjectFormEntry`](OmniumProjectFormEntry.md)>, nullable — Filter by form entries.
- `projectFormEntryAdvancedSearch`: [`OmniumProjectFormEntryAdvancedSearch`](OmniumProjectFormEntryAdvancedSearch.md)
- `createdFrom`: string (date-time), nullable — Minimum creation date.
- `createdTo`: string (date-time), nullable — Maximum creation date.
- `modifiedFrom`: string (date-time), nullable — Minimum modified date. Use with Omnium.Public.Projects.Query.OmniumProjectQueryRequestBase.ModifiedTo for delta queries. Deleted projects are never returned, so a delta query does not show that a project was deleted.
- `modifiedTo`: string (date-time), nullable — Maximum modified date.
- `fields`: [`OmniumFieldSelection`](OmniumFieldSelection.md)
- `take`: integer (int32), nullable — Number of items per page. Default applied when null: 10. Allowed range: 1–1000, or 1–100 when Omnium.Public.Projects.Query.OmniumProjectQueryRequest.IncludeComments is true.
- `page`: integer (int32), nullable — Page number (1-indexed). Default applied when null: 1. Max offset (Take * Page) is 10,000. For larger datasets — bulk exports, system syncs — use the scroll endpoint instead.
- `includeComments`: boolean — Set to true to return the comments and customerComments of the projects. Default: false. A response has the newest 1,000 comments of its projects, so use a small Take for projects with many comments.

**Used directly by endpoints in:**

- [Projects](../endpoints/projects.md)
