# Projects

Source: https://api.omnium.no/documentation

> Projects

Generated from the Omnium OpenAPI spec by `scripts/sync-api.ts` — do not edit by hand.
Common conventions and standard error responses (429, 500) are in `api/_INDEX.md`.

---

## `POST /api/Projects/Query`

**🧪 [Preview] Query projects. Returns project models with explicit control over filters, sorting, pagination and field selection.**

Operation ID: `ProjectQueryQuery` · **Preview**

> **🧪 Preview** — early access! This endpoint is fully functional, but its shape may still change while we finalize it.

Primary endpoint for fetching projects: single lookups, filtered lists, and paginated UI
queries. Pagination is capped at offset (Take * Page) of 10,000 — past that, use
POST /api/Projects/Query/Scroll.

Comments are not returned unless `includeComments` is true.

### Default values are omitted

To keep responses small, a field is left out when it holds its default value: `false`, `0`,
`null`, the empty date `0001-01-01T00:00:00`, the empty id
`00000000-0000-0000-0000-000000000000`, or an enum's first value. **A missing field that was
selected means that value, not "unknown".** `""` and `[]` are real values and are always
returned.

A field marked `nullable` in the schema has `null` as its default, so it is left out only
when it is null — a nullable boolean holding `false`, or a nullable number holding `0`, is
still returned.

### Examples

**1. Filtered list with a tight payload** (recommended).
```json
{
  "take": 50,
  "page": 1,
  "statuses": ["Active"],
  "storeIds": ["store-1"],
  "sort": [{ "field": "modified", "direction": "desc" }],
  "fields": { "exclude": ["workflowSteps", "logItems", "attachments"] }
}
```

**2. Only the fields you need.**
```json
{
  "customerId": "CUSTOMER-1",
  "fields": { "include": ["projectNumber", "status", "projectValue"] }
}
```

**Required role:** one of `ApiOwner`, `Admin`, `ProjectAdmin`, `ProjectRead`.

**Request body:** [`OmniumProjectQueryRequest`](../schemas/OmniumProjectQueryRequest.md) — Query request with filters, pagination, and field selection

**Responses:**

- 200: [`OmniumProjectOmniumQueryResult`](../schemas/OmniumProjectOmniumQueryResult.md) — Query successful
- 400: string — Invalid request parameters
- 503: string — The search could not be completed

---

## `POST /api/Projects/Query/Scroll`

**🧪 [Preview] Initiate a scroll session for retrieving large project datasets.**

Operation ID: `ProjectQueryQueryScroll` · **Preview**

> **🧪 Preview** — early access! This endpoint is fully functional, but its shape may still change while we finalize it.

Bulk extraction endpoint — full syncs to other systems (ERP, BI), data exports. Also
required past the 10,000 offset cap on POST /Query.

Returns a `scrollId` and the first batch. Pass `scrollId` to
GET /api/Projects/Query/Scroll/{scrollId} until it comes back null. The last batch can be
empty. Sessions expire after 10 minutes of inactivity; per-tenant concurrency is capped.

Same filter set as POST /Query (see request schema) and identical response shape, without
comments. Field selection applies to both the initial batch and continuations.

Deleted projects are never returned, so a delta sync with `modifiedFrom` does not show that
a project was deleted. Do a full scroll at intervals to find deleted projects.

### Default values are omitted

To keep responses small, a field is left out when it holds its default value: `false`, `0`,
`null`, the empty date `0001-01-01T00:00:00`, the empty id
`00000000-0000-0000-0000-000000000000`, or an enum's first value. **A missing field that was
selected means that value, not "unknown".** `""` and `[]` are real values and are always
returned.

A field marked `nullable` in the schema has `null` as its default, so it is left out only
when it is null — a nullable boolean holding `false`, or a nullable number holding `0`, is
still returned.

### Canonical example
Delta sync — every project modified since the last run, without the heavy fields:
```json
{
  "modifiedFrom": "2026-01-08T10:15:00Z",
  "scrollSize": 500,
  "fields": { "exclude": ["workflowSteps", "logItems", "attachments"] }
}
```

**Required role:** one of `ApiOwner`, `Admin`, `ProjectAdmin`, `ProjectRead`.

**Request body:** [`OmniumProjectScrollQueryRequest`](../schemas/OmniumProjectScrollQueryRequest.md) — Query request with filters and field selection

**Responses:**

- 200: [`OmniumProjectOmniumScrollableQueryResult`](../schemas/OmniumProjectOmniumScrollableQueryResult.md) — Scroll initiated successfully
- 400: string — Invalid request parameters
- 503: string — The search could not be completed

---

## `GET /api/Projects/Query/Scroll/{scrollId}`

**🧪 [Preview] Continue an active scroll session and fetch the next batch of projects.**

Operation ID: `ProjectQueryScrollContinuation` · **Preview**

> **🧪 Preview** — early access! This endpoint is fully functional, but its shape may still change while we finalize it.

Call repeatedly with the latest returned `scrollId` until it comes back null. The last batch
can be empty. Sessions expire after 10 minutes of inactivity. See
`POST /api/Projects/Query/Scroll` for the initiation endpoint and full request shape.

### Default values are omitted

To keep responses small, a field is left out when it holds its default value: `false`, `0`,
`null`, the empty date `0001-01-01T00:00:00`, the empty id
`00000000-0000-0000-0000-000000000000`, or an enum's first value. **A missing field that was
selected means that value, not "unknown".** `""` and `[]` are real values and are always
returned.

A field marked `nullable` in the schema has `null` as its default, so it is left out only
when it is null — a nullable boolean holding `false`, or a nullable number holding `0`, is
still returned.

**Required role:** one of `ApiOwner`, `Admin`, `ProjectAdmin`, `ProjectRead`.

| Param | In | Type | Required | Description |
|-------|----|------|----------|-------------|
| `scrollId` | path | string | Yes | The scroll ID from the previous response (initial Scroll call or a prior continuation) |

**Responses:**

- 200: [`OmniumProjectOmniumScrollableQueryResult`](../schemas/OmniumProjectOmniumScrollableQueryResult.md) — Scroll continuation successful
- 404: string — The scroll does not exist or has expired
- 503: string — The next batch could not be read

---

## `GET /api/Projects/{projectId}`

**Get single project**

Operation ID: `ProjectsGet`

**Required role:** one of `ApiOwner`, `Admin`, `ProjectAdmin`, `ProjectRead`.

| Param | In | Type | Required | Description |
|-------|----|------|----------|-------------|
| `projectId` | path | string | Yes |  |

**Responses:**

- 200: [`OmniumProject`](../schemas/OmniumProject.md) — Project found and returned
- 400: string — Project ID is invalid
- 404: [`ProblemDetails`](../schemas/ProblemDetails.md) — Project does not exist

---

## `GET /api/Projects/GetProjectsByPartner`

**Get all projects associated with supplier**

Operation ID: `ProjectsGetProjectsByPartner`

**Required role:** one of `ApiOwner`, `Admin`, `ProjectAdmin`, `ProjectRead`.

| Param | In | Type | Required | Description |
|-------|----|------|----------|-------------|
| `partnerId` | query | string | No | Partner identification |
| `page` | query | integer (int32) | No | Current page of the search request. Minimum 1. |
| `pageSize` | query | integer (int32) | No | Max 100. Minimum 1. |
| `sortOrder` | query | string | No | Property to sort by |

**Responses:**

- 200: [`OmniumProjectOmniumSearchResult`](../schemas/OmniumProjectOmniumSearchResult.md) — Projects found and returned
- 400: string — Parameters are invalid
- 404: [`ProblemDetails`](../schemas/ProblemDetails.md) — No projects found

---

## `GET /api/Projects/GetProjectsByCustomer`

**Get all projects associated with customer**

Operation ID: `ProjectsGetProjectsByCustomer`

**Required role:** one of `ApiOwner`, `Admin`, `ProjectAdmin`, `ProjectRead`.

| Param | In | Type | Required | Description |
|-------|----|------|----------|-------------|
| `customerId` | query | string | No | Customer identification |
| `page` | query | integer (int32) | No | Current page of the search request. Minimum 1. |
| `pageSize` | query | integer (int32) | No | Max 100. Minimum 1. |
| `sortOrder` | query | string | No | Property to sort by |

**Responses:**

- 200: [`OmniumProjectOmniumSearchResult`](../schemas/OmniumProjectOmniumSearchResult.md) — Projects found and returned
- 400: string — Parameters are invalid
- 404: [`ProblemDetails`](../schemas/ProblemDetails.md) — No projects found

---

## `POST /api/Projects/Search`

**Search for projects**

Operation ID: `ProjectsSearch`

**Required role:** one of `ApiOwner`, `Admin`, `ProjectAdmin`, `ProjectRead`.

**Request body:** [`OmniumProjectSearchRequest`](../schemas/OmniumProjectSearchRequest.md) — Search request

**Responses:**

- 200: [`OmniumProjectOmniumSearchResult`](../schemas/OmniumProjectOmniumSearchResult.md) — Success

---

## `GET /api/Projects/Create`

**Add project to OMS.**

Operation ID: `ProjectsCreate`

**Required role:** one of `ApiOwner`, `Admin`, `ProjectAdmin`.

| Param | In | Type | Required | Description |
|-------|----|------|----------|-------------|
| `projectTypeId` | query | string | No | ID of the project type to create |

**Responses:**

- 200: [`OmniumProject`](../schemas/OmniumProject.md) — Projects created and returned
- 400: string — ProjectTypeId invalid

---

## `POST /api/Projects/AddLogItem`

**Add log item to project**

Operation ID: `ProjectsAddLogItem`

**Required role:** one of `ApiOwner`, `Admin`, `ProjectAdmin`.

| Param | In | Type | Required | Description |
|-------|----|------|----------|-------------|
| `projectId` | query | string | No |  |

**Request body:** [`OmniumProjectLog`](../schemas/OmniumProjectLog.md) — The log item to add.

**Responses:**

- 200: [`OmniumProject`](../schemas/OmniumProject.md) — Success
- 400: string — Bad Request
- 404: string — Not Found
- 409: [`ProblemDetails`](../schemas/ProblemDetails.md) — Conflict

---

## `POST /api/Projects/Activate`

**Activate project - Used to reactivate cancelled projects or projects on hold. Will trigger reactivation notification if configured on the project type.**

Operation ID: `ProjectsActivate`

**Required role:** one of `ApiOwner`, `Admin`, `ProjectAdmin`.

| Param | In | Type | Required | Description |
|-------|----|------|----------|-------------|
| `projectId` | query | string | Yes |  |
| `comment` | query | string | No |  |

**Responses:**

- 200: [`OmniumProject`](../schemas/OmniumProject.md) — Success
- 400: string — Bad Request

---

## `POST /api/Projects/UpdateProjectStatus`

**Update project status**

Operation ID: `ProjectsUpdateProjectStatus`

**Required role:** one of `ApiOwner`, `Admin`, `ProjectAdmin`.

| Param | In | Type | Required | Description |
|-------|----|------|----------|-------------|
| `projectId` | query | string | No |  |
| `status` | query | string | No | Completed, WorkflowCompleted, Active, New, Cancelled, Deleted, OnHold, CancelledByCustomer, CancelledByPartner, CancelledByInternal |
| `comment` | query | string | No |  |

**Responses:**

- 200: [`OmniumProject`](../schemas/OmniumProject.md) — Success
- 400: string — Bad Request

---

## `POST /api/Projects/UpdateProjectProductStatus`

**Update the status of individual products in a project**

Operation ID: `ProjectsUpdateProjectProductStatus`

**Required role:** one of `ApiOwner`, `Admin`, `ProjectAdmin`.

**Request body:** [`OmniumUpdateProjectProductStatusRequest`](../schemas/OmniumUpdateProjectProductStatusRequest.md) — Request containing project ID and per-product status updates

**Responses:**

- 200: [`OmniumProject`](../schemas/OmniumProject.md) — Product statuses updated successfully. Updated project is returned.
- 400: string — Invalid request
- 404: string — Project not found
- 409: [`ProblemDetails`](../schemas/ProblemDetails.md) — Conflict

---

## `PUT /api/Projects`

**Update project**

Operation ID: `ProjectsUpdateProject`

**Required role:** one of `ApiOwner`, `Admin`, `ProjectAdmin`.

| Param | In | Type | Required | Description |
|-------|----|------|----------|-------------|
| `runWorkflow` | query | boolean | No | If true, workflow will be processed |

**Request body:** [`OmniumProjectUpdateRequest`](../schemas/OmniumProjectUpdateRequest.md) — Project to update

**Responses:**

- 200: [`OmniumProject`](../schemas/OmniumProject.md) — Project is saved with updated information. Updated project is returned.
- 400: string — Invalid project in request
- 404: string — Project not found
- 409: [`ProblemDetails`](../schemas/ProblemDetails.md) — Conflict

---

## `PATCH /api/Projects`

**Patch Project - update only values in request**

Operation ID: `ProjectsPatchProject`

**Required role:** one of `ApiOwner`, `Admin`, `ProjectAdmin`.

| Param | In | Type | Required | Description |
|-------|----|------|----------|-------------|
| `runWorkflow` | query | boolean | No | If true, workflow will be processed |

**Request body:** [`OmniumProjectPatch`](../schemas/OmniumProjectPatch.md) — Project patches. Properties with value will be updated

**Responses:**

- 200: [`OmniumProject`](../schemas/OmniumProject.md) — Project updated successfully
- 400: string — Project patch is invalid
- 404: string — Not Found
- 409: [`ProblemDetails`](../schemas/ProblemDetails.md) — Conflict

---

## `PUT /api/Projects/{projectId}/partner/{businessCustomerId}`

**Add partner to project**

Operation ID: `ProjectsAddPartnerToProject`

**Required role:** one of `ApiOwner`, `Admin`, `ProjectAdmin`.

| Param | In | Type | Required | Description |
|-------|----|------|----------|-------------|
| `projectId` | path | string | Yes |  |
| `businessCustomerId` | path | string | Yes |  |

**Responses:**

- 200: [`OmniumProject`](../schemas/OmniumProject.md) — Project is saved with updated information. Updated project is returned.
- 400: string — Invalid project in request
- 404: string — Project not found
- 409: [`ProblemDetails`](../schemas/ProblemDetails.md) — Conflict

---

## `DELETE /api/Projects/{projectId}/partner`

**Delete partner from project**

Operation ID: `ProjectsDeletePartnerFromProject`

**Required role:** one of `ApiOwner`, `Admin`, `ProjectAdmin`.

| Param | In | Type | Required | Description |
|-------|----|------|----------|-------------|
| `projectId` | path | string | Yes |  |

**Responses:**

- 200: [`OmniumProject`](../schemas/OmniumProject.md) — Project is saved with updated information. Updated project is returned.
- 400: string — Invalid project in request
- 404: string — Project not found
- 409: [`ProblemDetails`](../schemas/ProblemDetails.md) — Conflict

---

## `GET /api/Projects/GetProjectTypes`

**Get all project types**

Operation ID: `ProjectsGetProjectTypes`

**Required role:** one of `ApiOwner`, `Admin`, `ProjectAdmin`, `ProjectRead`.

**Responses:**

- 200: List<[`OmniumProjectType`](../schemas/OmniumProjectType.md)> — Projects found and returned
- 404: [`ProblemDetails`](../schemas/ProblemDetails.md) — No project types found

---

## `POST /api/Projects/AddCustomerToProject`

**Add customer info to a project**

Operation ID: `ProjectsAddCustomerToProject`

**Required role:** one of `ApiOwner`, `Admin`, `ProjectAdmin`.

**Request body:** [`OmniumProject`](../schemas/OmniumProject.md) — Project containing customer object to store

**Responses:**

- 200: [`OmniumProject`](../schemas/OmniumProject.md) — Project is saved with new customer. Updated project is returned.
- 400: string — Invalid project in request
- 404: Project not found
- 409: [`ProblemDetails`](../schemas/ProblemDetails.md) — Conflict

---

## `POST /api/Projects/AddBusinessCustomerToProject`

**Add existing business customer info to a project**

Operation ID: `ProjectsAddBusinessCustomerToProject`

**Required role:** one of `ApiOwner`, `Admin`, `ProjectAdmin`.

| Param | In | Type | Required | Description |
|-------|----|------|----------|-------------|
| `projectId` | query | string | Yes | ID of project |
| `businessCustomerId` | query | string | Yes | ID of business customer |

**Responses:**

- 200: [`OmniumProject`](../schemas/OmniumProject.md) — Project is saved with new customer. Updated project is returned.
- 404: string — Business customer not found

---

## `POST /api/Projects/AddStoreToProject`

**Add store id to a project**

Operation ID: `ProjectsAddStoreToProject`

**Required role:** one of `ApiOwner`, `Admin`, `ProjectAdmin`.

| Param | In | Type | Required | Description |
|-------|----|------|----------|-------------|
| `runWorkflow` | query | boolean | No | If true, workflow will be processed |

**Request body:** [`OmniumProject`](../schemas/OmniumProject.md) — Project containing store id

**Responses:**

- 200: [`OmniumProject`](../schemas/OmniumProject.md) — Project is saved with new store. Updated project is returned.
- 400: string — Invalid project in request
- 404: Project not found
- 409: [`ProblemDetails`](../schemas/ProblemDetails.md) — Conflict

---

## `POST /api/Projects/AddFormElementsToProject`

**Add information (key, value) to a project**

Operation ID: `ProjectsAddFormElementsToProject`

**Required role:** one of `ApiOwner`, `Admin`, `ProjectAdmin`.

**Request body:** [`OmniumProject`](../schemas/OmniumProject.md) — Project containing form data

**Responses:**

- 200: [`OmniumProject`](../schemas/OmniumProject.md) — Project is saved with form elements. Updated project is returned.
- 400: string — Invalid project in request
- 404: Project not found
- 409: [`ProblemDetails`](../schemas/ProblemDetails.md) — Conflict

---

## `GET /api/Projects/{projectId}/Invoices`

**Get all invoices associated with project**

Operation ID: `ProjectsGetInvoicesForProject`

**Required role:** one of `ApiOwner`, `Admin`, `ProjectAdmin`, `ProjectRead`.

| Param | In | Type | Required | Description |
|-------|----|------|----------|-------------|
| `projectId` | path | string | Yes | Project identification |
| `page` | query | integer (int32) | No | Current page of the search request. Minimum 1. |
| `pageSize` | query | integer (int32) | No | Max 100. Minimum 1. |
| `isPaid` | query | boolean | No | Add filter on payment-status |

**Responses:**

- 200: [`OmniumInvoiceOmniumSearchResult`](../schemas/OmniumInvoiceOmniumSearchResult.md) — Invoices found and returned
- 400: string — Parameters are invalid
- 404: [`ProblemDetails`](../schemas/ProblemDetails.md) — No invoices found

---

## `POST /api/Projects/Cancel`

**Cancel project**

Operation ID: `ProjectsCancel`

**Required role:** one of `ApiOwner`, `Admin`, `ProjectAdmin`.

**Request body:** [`OmniumProjectCancelRequest`](../schemas/OmniumProjectCancelRequest.md)

**Responses:**

- 200: [`OmniumProject`](../schemas/OmniumProject.md) — Success
- 400: string — Bad Request
- 409: [`ProblemDetails`](../schemas/ProblemDetails.md) — Conflict

---

## `POST /api/Projects/Decline`

**Decline workflow step (go to previous step)**

Operation ID: `ProjectsDecline`

**Required role:** one of `ApiOwner`, `Admin`, `ProjectAdmin`.

**Request body:** [`OmniumWorkflowStepRequest`](../schemas/OmniumWorkflowStepRequest.md)

**Responses:**

- 200: [`OmniumProject`](../schemas/OmniumProject.md) — Success
- 409: [`ProblemDetails`](../schemas/ProblemDetails.md) — Conflict

---

## `POST /api/Projects/Accept`

**Accept workflow step (go to next step)**

Operation ID: `ProjectsAccept`

**Required role:** one of `ApiOwner`, `Admin`, `ProjectAdmin`.

**Request body:** [`OmniumWorkflowStepRequest`](../schemas/OmniumWorkflowStepRequest.md)

**Responses:**

- 200: [`OmniumProject`](../schemas/OmniumProject.md) — Success
- 409: [`ProblemDetails`](../schemas/ProblemDetails.md) — Conflict

---

## `POST /api/Projects/AcceptPartnerRequest`

**Accept workflow step (go to next step)**

Operation ID: `ProjectsAcceptPartnerRequest`

**Required role:** one of `ApiOwner`, `Admin`, `ProjectAdmin`.

**Request body:** [`OmniumWorkflowStepRequest`](../schemas/OmniumWorkflowStepRequest.md)

**Responses:**

- 200: [`OmniumProject`](../schemas/OmniumProject.md) — Success
- 400: string — Bad Request
- 404: string — Not Found
- 409: [`ProblemDetails`](../schemas/ProblemDetails.md) — Conflict

---

## `POST /api/Projects/{projectId}/Partners`

**Add partners to project**

Operation ID: `ProjectsAddPartners`

**Required role:** one of `ApiOwner`, `Admin`, `ProjectAdmin`.

| Param | In | Type | Required | Description |
|-------|----|------|----------|-------------|
| `businessCustomerIds` | query | List<string> | No |  |
| `projectId` | path | string | Yes |  |

**Responses:**

- 200: [`OmniumProject`](../schemas/OmniumProject.md) — Success
- 400: string — Bad Request
- 404: string — Not Found
- 409: [`ProblemDetails`](../schemas/ProblemDetails.md) — Conflict

---

## `DELETE /api/Projects/{projectId}/Partners`

**Delete partners from project**

Operation ID: `ProjectsDeletePartners`

**Required role:** one of `ApiOwner`, `Admin`, `ProjectAdmin`.

| Param | In | Type | Required | Description |
|-------|----|------|----------|-------------|
| `businessCustomerIds` | query | List<string> | No |  |
| `projectId` | path | string | Yes |  |

**Responses:**

- 200: [`OmniumProject`](../schemas/OmniumProject.md) — Success
- 400: string — Bad Request
- 404: string — Not Found
- 409: [`ProblemDetails`](../schemas/ProblemDetails.md) — Conflict

---

## `POST /api/Projects/DeclinePartnerRequest`

**Decline workflow step (go to previous step)**

Operation ID: `ProjectsDeclinePartnerRequest`

**Required role:** one of `ApiOwner`, `Admin`, `ProjectAdmin`.

**Request body:** [`OmniumWorkflowStepRequest`](../schemas/OmniumWorkflowStepRequest.md)

**Responses:**

- 200: [`OmniumProject`](../schemas/OmniumProject.md) — Success
- 400: string — Bad Request
- 404: string — Not Found
- 409: [`ProblemDetails`](../schemas/ProblemDetails.md) — Conflict

---

## `POST /api/Projects/GoToWorkflowStep`

**Go to specific workflow step**

Operation ID: `ProjectsGoToWorkflowStep`

**Required role:** one of `ApiOwner`, `Admin`, `ProjectAdmin`.

| Param | In | Type | Required | Description |
|-------|----|------|----------|-------------|
| `runWorkflow` | query | boolean | No | Default true: the project type's workflow is processed for the step being moved to, which may notify the customer by email/SMS. Set to false to move the step silently - the step change, project log entry, deadline and any status transition are still saved, only the workflow actions are skipped |

**Request body:** [`OmniumWorkflowStepRequest`](../schemas/OmniumWorkflowStepRequest.md)

**Responses:**

- 200: [`OmniumProject`](../schemas/OmniumProject.md) — Success
- 409: [`ProblemDetails`](../schemas/ProblemDetails.md) — Conflict

---

## `POST /api/Projects/{projectId}/ChangeProjectType`

**Change the project type of a project, or refresh the project from the project type it already has**

Operation ID: `ProjectsChangeProjectType`

The workflow steps, check lists and the settings the project copies from its project type are taken from the project type again.
Leave ProjectTypeId empty to refresh the project from its current project type, for example after steps have been added to the project type.
Unless ResetWorkflowSteps is true, steps and check list items that match keep their dates and completion, and a project that stays on
its current step keeps its deadline.

**Required role:** one of `ApiOwner`, `Admin`, `ProjectAdmin`.

| Param | In | Type | Required | Description |
|-------|----|------|----------|-------------|
| `projectId` | path | string | Yes | ID of the project |
| `runWorkflow` | query | boolean | No | If true, the workflow actions of the new current step are processed, which may notify the customer by email/SMS |

**Request body:** [`OmniumChangeProjectTypeRequest`](../schemas/OmniumChangeProjectTypeRequest.md) — The project type and step to change to

**Responses:**

- 200: [`OmniumProject`](../schemas/OmniumProject.md) — Project type changed. Updated project is returned.
- 400: string — Invalid request, or the workflow step is not on the project type
- 404: string — Project or project type not found
- 409: [`ProblemDetails`](../schemas/ProblemDetails.md) — Conflict

---

## `POST /api/Projects/{projectId}/AddRejectingPartner`

**Add partner to list of partners rejecting project**

Operation ID: `ProjectsAddRejectingPartner`

**Required role:** one of `ApiOwner`, `Admin`, `ProjectAdmin`.

| Param | In | Type | Required | Description |
|-------|----|------|----------|-------------|
| `projectId` | path | string | Yes | The ID of the project. |
| `rejectingPartnerId` | query | string | No | PartnerId |

**Responses:**

- 200: Partner successfully added to list of rejecting partners
- 400: string
- 404: string
- 409: [`ProblemDetails`](../schemas/ProblemDetails.md) — Conflict

---

## `DELETE /api/Projects/{projectId}/RemoveRejectingPartner`

**Remove partner from list of partners rejecting project**

Operation ID: `ProjectsRemoveRejectingPartner`

**Required role:** one of `ApiOwner`, `Admin`, `ProjectAdmin`.

| Param | In | Type | Required | Description |
|-------|----|------|----------|-------------|
| `projectId` | path | string | Yes | The ID of the project. |
| `rejectingPartnerId` | query | string | No | PartnerId |

**Responses:**

- 200: Partner successfully removed from list of rejecting partners
- 400: string
- 404: string
- 409: [`ProblemDetails`](../schemas/ProblemDetails.md) — Conflict

---

## `POST /api/Projects/Project/{projectId}/SendEmail`

**Send E-mail**

Operation ID: `ProjectsSendEmail`

**Required role:** one of `ApiOwner`, `Admin`, `ProjectAdmin`.

| Param | In | Type | Required | Description |
|-------|----|------|----------|-------------|
| `projectId` | path | string | Yes | The ID of the project. |

**Request body:** [`OmniumEmailMessage`](../schemas/OmniumEmailMessage.md) — E-mail-message to send

**Responses:**

- 200: Email is sent
- 400: string — Email is invalid
- 404: string — Not Found
- 409: [`ProblemDetails`](../schemas/ProblemDetails.md) — Conflict

---

## `POST /api/Projects/Project/{projectId}/SendSms`

**Send SMS**

Operation ID: `ProjectsSendSms`

**Required role:** one of `ApiOwner`, `Admin`, `ProjectAdmin`.

| Param | In | Type | Required | Description |
|-------|----|------|----------|-------------|
| `projectId` | path | string | Yes | The ID of the project. |

**Request body:** [`OmniumSmsMessage`](../schemas/OmniumSmsMessage.md) — SMS-message to send

**Responses:**

- 200: SMS is sent
- 400: string — SMS is invalid
- 404: string — Not Found
- 409: [`ProblemDetails`](../schemas/ProblemDetails.md) — Conflict
