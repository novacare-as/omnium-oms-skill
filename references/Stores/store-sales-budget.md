# Store Sales Budget

Source: https://docs.omnium.no/docs/Stores/store-sales-budget

> How Omnium stores a daily sales budget per store and compares it with sales from the analytics index, and what controls access to it

## Overview

A store can have a **sales budget**: the expected sales for each day, including VAT, in the store's currency. Omnium compares the budget with the store's actual sales and shows the result in three places:

*   The **Budget** tab when you edit a store in the Omnium UI, where the budget is typed or pasted day by day.
*   Three dashboard gadgets in the Omnium UI: **Budget status**, **Sales against budget** and **Budget by store**.
*   Five gadgets on the Quick Access dashboard of Omnium In-Store: **Budget**, **Sales against budget**, **Budget per day**, **Budget by store** and **Sales per salesperson**.

The OMS and Omnium In-Store read the same comparison, so they show the same figures for the same stores and period. Nothing changes for a tenant until someone enters a budget, and no tenant setting is needed to turn the feature on.

The sales budget has no public API yet. Budgets are entered in the Omnium UI only. Importing budgets through the public API is planned for a later release.

* * *

## The budget data model

The budget is stored per store and per month, separately from the store itself, so a year of budgets does not make the store larger. When a store is deleted, its budgets are deleted with it.

| Concept | Description |
| --- | --- |
| Day value | One amount per store per calendar day, including VAT. |
| Empty day | No budget is set for the day. The day is left out of the share of budget. |
| Zero | A budget of 0, for example a closed day. It counts as a day with a budget. |
| Negative values | Not allowed. A month with a negative day is refused when it is saved. |
| Currency | The store's currency, stamped on the month when it is saved, and kept with it. |
| Month | Budgets are saved one month at a time, with one value for every day of the month. |

The store's currency is the currency of the store's markets when they all share one currency. When the markets have several currencies, or the store has no market, the tenant's default currency is used.

The first release has one budget level only: a total per store per day, including VAT. There is no budget per hour, per store group or excluding VAT.

* * *

## How sales are counted

Actual sales come from the analytics order line index, the same index as the Insights and sales report gadgets.

| Rule | How it works |
| --- | --- |
| Amount | The order line amount including VAT. |
| Store | The store the order was placed in. |
| Day | The order date, in the tenant's time zone. |
| Order types | `Pos`, `Online`, `ClickAndCollect`, `Bopis`, `PreOrder`, `ShipFromStore` and `Subscription`. Orders of other order types are not counted. |
| Excluded products | Products excluded from analytics are left out, as in the other analytics reports. |
| Deleted orders | Left out. |
| Returns | Subtracted on the return date, from the store of the original order. |
| Cancelled | Left out: lines cancelled in full, and every line of an order on a cancelled status (a built-in cancelled status, or a status marked as cancelled in the order type's workflow). A line that is only partly cancelled is not left out. |
| Freight | Left out. |
| Market | Ignored. A store's budget covers all its sales, whatever the market. |

The budget gadgets subtract returns. The **Total Revenue** and **Sales compared to last year** gadgets do not, so their figures differ from the budget gadgets for the same store and period.

* * *

## Share of budget, today and projection

The comparison works per store and per day, then adds up the stores.

**Share of budget** is sales divided by budget over the finished days, the days up to and including yesterday, that have a budget. Sales on a day without a budget are shown but are not part of the share. The share is not shown until there is at least one finished day with a budget above 0, for example on the first day of a month.

**Today** is shown on its own: today's sales so far against today's budget. Today is never part of the share and never gets a color.

**Projection** is the share of budget times the budget for the whole period, plus the sales already made on finished days without a budget, which no budget covers. It answers: if the rest of the period keeps the same pace against its budget, where does it end? The accumulated charts count those sales too, so the projection line starts where the sales line ends. For a finished period the projection equals the period's sales. For several stores, the projection is the sum of each store's projection. A store with no share yet (no finished day with a budget above 0) counts with its period budget and those sales, and while no store has a share, there is no projection.

The share gets a fixed color in the gadgets and on the **Budget** tab:

| Share of budget | Color |
| --- | --- |
| 100 % or more | Green |
| 90 to 99 % | Yellow |
| Under 90 % | Red |

The color is judged on the whole percent as shown, so a share shown as 100 % is never yellow.

### Several stores

*   The totals include only the stores that have a budget in the period. The gadgets show how many stores have no budget.
*   When the stores with a budget share one currency, the totals are in that currency. Otherwise each store is converted to the user's report currency at today's exchange rate.
*   In the OMS, the gadgets follow the store selection in the top bar, cut to the stores the user has access to. In Omnium In-Store, they follow the app's store filter. With no store selected, every store the user has access to is included, and only stores with a budget or sales in the period are listed and counted as stores without a budget. A selection that holds none of the user's stores counts as no selection; the scope never reaches stores the user has no access to.

### Example

A store has a budget of 3,000 a day from Monday to Saturday and no budget on Sunday. On Wednesday afternoon:

| Day | Budget | Sales | Counted in the share |
| --- | --- | --- | --- |
| Monday | 3,000 | 3,300 | Yes |
| Tuesday | 3,000 | 2,700 | Yes |
| Wednesday (today) | 3,000 | 1,200 so far | No, shown as today's progress |

Share of budget through yesterday: 6,000 / 6,000 = 100 %. The week's budget is 18,000, so the projection for the week is 18,000.

* * *

## How fresh the sales are

Sales are as fresh as the analytics order line index:

*   When the tenant's order workflow has the [Analytics Indexing](../Order/workflow-steps/analytics/analytics-indexing.md) step, an order is indexed as soon as the step runs.
*   Otherwise orders are indexed by the [Analytics Order Line](../configuration/scheduled-tasks/analytics/analytics-order-line.md) scheduled task, at the interval it is scheduled to run.

The gadgets show **Sales updated** with the start time of the last run of the Analytics Order Line scheduled task. How close today's figures follow the tills therefore depends on whether the order workflow has the Analytics Indexing step, or else on how often the scheduled task runs.

Days older than a week are cached for 24 hours. A change to an order older than a week can take up to a day to show in the budget figures.

* * *

## Access control

### Who can see and change the budget

The **Budget** tab is guarded by its own function, **Store budget** (`storeBudget`). You find it in **Configuration → Authorization → Access Rights**: select **Stores**, then **Store**, and open the **Functions** tab.

| Access level | What the user can do |
| --- | --- |
| Read | See the **Budget** tab and the budget and sales on it, and the figures in the budget gadgets in the OMS and in Omnium In-Store |
| Update | Change and save the budget |

The function is inherited: until an administrator changes it, each role has the same access to the budget as it has to the store, so a role that can only read stores sees the budget but cannot change it. On the **Functions** tab, a role is turned on or off for **Store budget**; a role that is turned on gets both Read and Update. A user can only see or change the budget of stores the user has access to.

On a tenant whose access rights do not have the function yet, **Store budget** shows on the **Functions** tab as **Not added**. Choose **Add** to add it with the roles of the store page, or **Off** to add it turned off for all roles.

### Who sees the gadgets

*   **OMS dashboard gadgets** belong to the `ordercharts` tenant access area, the same as the other sales gadgets. On a tenant whose access rights include `ordercharts` (or `allgadgets`), the gadget picker offers them to the users who have Read on **Store budget**, as the **Budget** tab needs. The figures need the same right and cover the stores the user has access to. A user without it who opens a dashboard that already holds a budget gadget, for example a shared dashboard, sees "You do not have access to sales budgets." in the gadget.
*   **Omnium In-Store gadgets** need Read on **Store budget** as well, on top of a role that can read orders, and show the stores the user has access to. Without the right, the In-Store API answers 403 and the gadget shows "You do not have access to sales budgets." with no retry. Roles a user has through a role group count, as in the OMS. A session that is signed in with API credentials instead of a person has no roles from the access rights, so it only gets the budget when the API user has the Admin role. The gadgets need an app release that has them; an older app shows nothing where a synced layout has a budget gadget.

* * *

## Related documentation

*   [Stores, Markets & Warehouses](stores-markets-warehouses.md)
*   [Analytics Order Line scheduled task](../configuration/scheduled-tasks/analytics/analytics-order-line.md)
*   [Analytics Indexing workflow step](../Order/workflow-steps/analytics/analytics-indexing.md)
*   [Store configuration](store-config.md)
