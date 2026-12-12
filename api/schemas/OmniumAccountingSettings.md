# OmniumAccountingSettings

Accounting settings of the tenant: the chart of accounts, tax groups and the generation of accounting postings.

**Fields:**

- `chartOfAccounts`: List<[`OmniumChartOfAccountEntry`](OmniumChartOfAccountEntry.md)>, nullable — Chart of accounts
- `defaultCurrencyCode`: string, nullable — ISO code of the currency postings are made in, for example NOK. When it is set, payments in another currency are left out of the bookkeeping file. Empty means NOK, and no payment is left out.
- `timeZone`: string, nullable — Timezone id (e.g. "Europe/Oslo") defining the accounting calendar day: which local day an order's Modified timestamp falls on for Web-Fulfillment postings, and when the daily task's cutoff hour has passed. Falls back to FormattingSettings.TimeZone. Changing it shifts day boundaries — re-running the backfill over already-posted days can double-post orders modified near midnight.
- `roundToWholeUnits`: boolean — Amounts in the bookkeeping file are rounded to whole units, and a line on the rounding account takes the difference.
- `taxGroupsEnabled`: boolean — Feature flag. When false, the tax-groups subsystem is dormant: no new lookups, no new fields read, no behavioural change anywhere in the system.
- `taxGroups`: List<[`OmniumTaxGroup`](OmniumTaxGroup.md)>, nullable — Tenant-managed chart of tax groups. Empty list = chart not configured.
- `defaultTaxGroupCode`: string, nullable — Code of the tax group used when a product / price / line doesn't specify one. Must reference an active entry in TaxGroups, and is required when TaxGroupsEnabled = true and there are tax groups. Optional when TaxGroups is empty: it then names a code the stores define, each store with its own tax groups needs a row for it, and without it a line without a store row keeps the rate of its price or market.
- `postingEnabled`: boolean — Feature flag for accounting postings. When false, no postings are generated.
- `webFulfillmentPostingEnabled`: boolean — Sub-flag for the daily Web-Fulfillment posting task. Tenants without web/CS orders fulfilled from stores leave this off.
- `webFulfillmentPostingPerOrderType`: boolean — When true, the daily Web-Fulfillment task produces one posting per (store, order type, date) instead of one per (store, date), letting accounting separate e.g. Online vs ClickAndCollect. The daily task is forward-only, so flipping this is safe going forward; re-running the backfill endpoint over days already posted under the other mode can double-post.
- `overShortAccountNumber`: string, nullable — GL account number for cash discrepancies (counted − expected). Takes precedence over any COA entry with Category = OverShort.
- `balanceTolerance`: number (decimal) — Tolerance used when deciding whether to auto-balance a posting to the OverShort account.
- `draftOrphanTimeoutMinutes`: integer (int32) — Grace period before the cleanup task removes orphan Draft postings (and their lines).
- `webFulfillmentPostingCutoffHour`: integer (int32) — Accounting-local hour before which the daily Web-Fulfillment task will not post yesterday, so captures/refunds landing around midnight settle onto the day they belong to first.
- `postingExclusions`: List<[`OmniumPostingExclusionRule`](OmniumPostingExclusionRule.md)>, nullable — Rules that exclude matching orders' sales and/or return side from Web-Fulfillment postings. Within a rule, non-empty lists are AND'ed (empty list = matches anything); multiple rules are OR'ed. Web-fulfillment flow only — POS Z-report postings are never filtered.
