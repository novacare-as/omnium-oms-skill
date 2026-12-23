# POS | Reports

Source: https://api.omnium.no/documentation

Generated from the Omnium OpenAPI spec by `scripts/sync-api.ts` — do not edit by hand.
Common conventions and standard error responses (429, 500) are in `api/_INDEX.md`.

---

## `POST /api/ZReport/GetOmniumZReports`

**Endpoint for fetching z reports. Reports are fetched from POS connectors if any IZReportFetcher connectors are configured for the tenant.**

Operation ID: `ZReportGetOmniumZReports`

ToDate will default to DateTime.now and fromDate will default to DateTime.Now.AddDays(-10);

When StoreGroupIds are provided they are expanded to the stores in those groups and merged
with any explicitly listed StoreIds before fetching.

Example to fetch the last 10 days of z-reports:
{
    "fromDate": null,
    "toDate": null,
    "marketIds": null,
    "storeIds": null,
    "storeGroupIds": null
}

**Required role:** one of `ApiOwner`, `Admin`, `OrderAdmin`, `OrderRead`.

**Request body:** [`OmniumZReportFilter`](../../schemas/OmniumZReportFilter.md)

**Responses:**

- 200: List<[`OmniumZReport`](../../schemas/OmniumZReport.md)> — Success
- 400: string — Bad Request

---

## `POST /api/ZReport/GetOmniumZReportStoreTotals`

**Endpoint for fetching a store total of the z reports: for each store, the z reports of its registers and the total they add up to. Reports are fetched the same way as GetOmniumZReports, from POS connectors if any IZReportFetcher connectors are configured for the tenant.**

Operation ID: `ZReportGetOmniumZReportStoreTotals`

Takes the same filter as GetOmniumZReports. ToDate will default to DateTime.now and fromDate will default to
DateTime.Now.AddDays(-10); StoreGroupIds are expanded to the stores in those groups.

The result has one item for each store with z reports in the period, and one for each currency when a
store has registers in more than one currency. Each item holds the register z reports (as GetOmniumZReports
returns them) and the store total. The store total is a summary for the store, not a z report, so it has no
z report number, register, operator or accumulated grand total.

Example to fetch the store totals of the last 10 days for one store:
{
    "fromDate": null,
    "toDate": null,
    "marketIds": null,
    "storeIds": ["store1"],
    "storeGroupIds": null
}

**Required role:** one of `ApiOwner`, `Admin`, `OrderAdmin`, `OrderRead`.

**Request body:** [`OmniumZReportFilter`](../../schemas/OmniumZReportFilter.md)

**Responses:**

- 200: List<[`OmniumZReportStoreTotal`](../../schemas/OmniumZReportStoreTotal.md)> — Success
- 400: string — Bad Request

---

## `POST /api/ZReport/GenerateSAFTReport`

**Generates the SAF-T Cash Register file (Skatteetaten's schema version 1.00) of a Norwegian store: the Z reports its registers took in the period, and the signed transactions and the events those Z reports cover.**

Operation ID: `ZReportGenerateSAFTReport`

The period is whole Norwegian days: from the date of From through the date of To. A time without a time zone is taken as
Norwegian time. Transactions in the period that no Z report covers yet are left out of the file; the header
X-Saft-Uncovered-Transactions counts them, and X-Saft-Warnings counts what else makes the file less than the whole journal of
its Z reports, such as transactions recorded before the registers signed their journal, which the file states without a
signature.

Answers 403 for a store the caller has no access to, and 422 with the reason when the file cannot be made: the store does not
follow the Norwegian rules or has no organization number.

Example:
{
    "storeId": "store1",
    "from": "2026-11-01",
    "to": "2026-11-30"
}

**Required role:** one of `ApiOwner`, `Admin`, `OrderAdmin`, `OrderRead`.

**Request body:** [`GenerateSAFTReportRequest`](../../schemas/GenerateSAFTReportRequest.md) — The store ID and the period of the file.

**Responses:**

- 200: Success
- 400: string — Bad Request
- 403: string — Forbidden
- 422: string — Client Error
