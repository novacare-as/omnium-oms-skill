# Products | Alerts

Source: https://api.omnium.no/documentation

> Product alerts.

Generated from the Omnium OpenAPI spec by `scripts/sync-api.ts` — do not edit by hand.
Common conventions and standard error responses (429, 500) are in `api/_INDEX.md`.

---

## `POST /api/ProductAlerts/Add`

**Add or Update a productAlert. If ID is null, it will be created.**

Operation ID: `ProductAlertsAdd`

A request without an ID is ignored when the customer already has an active alert for the same SKU and store.
The customer is the email (not case-sensitive), or the phone when there is no email. The response is then
200 instead of 201, the existing alert is not changed, and no notification is sent.
An alert that has already been triggered and waits for a delayed notification does not count as active here.

**Required role:** one of `ApiOwner`, `Admin`, `ProductAdmin`.

**Request body:** [`OmniumProductAlertRequest`](../../schemas/OmniumProductAlertRequest.md) — The product alert object

**Responses:**

- 200: string — Success
- 201: Created
- 400: string — Bad Request

---

## `DELETE /api/ProductAlerts/Deactivate`

**Deactivate productAlerts. Active flag will be set to false, and contact information will be removed.**

Operation ID: `ProductAlertsDeactivate`

**Required role:** one of `ApiOwner`, `Admin`, `ProductAdmin`.

| Param | In | Type | Required | Description |
|-------|----|------|----------|-------------|
| `omniumProductAlertIds` | query | List<string> | Yes | Product alert Ids - The id of product alert objects to deactivate |

**Responses:**

- 201: Created
- 400: string — Bad Request

---

## `GET /api/ProductAlerts/GetProductAlerts`

**Get ProductAlerts.**

Operation ID: `ProductAlertsGetProductAlerts`

**Required role:** one of `ApiOwner`, `Admin`, `ProductAdmin`, `ProductRead`.

| Param | In | Type | Required | Description |
|-------|----|------|----------|-------------|
| `page` | query | integer (int32) | No | Page number |
| `take` | query | integer (int32) | No | Number of elements |

**Responses:**

- 200: Success
- 400: string — Bad Request

---

## `POST /api/ProductAlerts/SearchProductAlerts`

**Search for product alerts.**

Operation ID: `ProductAlertsSearchProductAlerts`

**Required role:** one of `ApiOwner`, `Admin`, `ProductAdmin`, `ProductRead`.

**Request body:** [`OmniumProductAlertSearchRequest`](../../schemas/OmniumProductAlertSearchRequest.md) — Request with search params

**Responses:**

- 200: Success

---

## `POST /api/ProductAlerts/Search`

**Search for product alerts, returning the total hit count and the facets available for the result.**

Operation ID: `ProductAlertsSearch`

Same filters as SearchProductAlerts, but wrapped in the standard search envelope. Facets are
returned for Source, ReferralStore and Store, plus one per custom property key.

**Required role:** one of `ApiOwner`, `Admin`, `ProductAdmin`, `ProductRead`.

**Request body:** [`OmniumProductAlertSearchRequest`](../../schemas/OmniumProductAlertSearchRequest.md) — Request with search params

**Responses:**

- 200: [`OmniumProductAlertOmniumSearchResult`](../../schemas/OmniumProductAlertOmniumSearchResult.md) — Success
