# Fetch POS Transactions

Source: https://docs.omnium.no/docs/Order/pos-transactions

> Fetch finished POS transactions, such as sales, returns and cash movements, with POST /api/PosTransactions/Search.

Use `POST /api/PosTransactions/Search` to fetch the POS transactions that your registers have recorded. Each request searches one store and returns the newest transactions first. It requires the `OrderRead` or `OrderAdmin` role, and access to the store.

## Search a store

```
POST /api/PosTransactions/Search
Content-Type: application/json
```

```json
{
  "storeId": "oslo-city",
  "from": "2026-11-24T00:00:00Z",
  "to": "2026-12-01T00:00:00Z",
  "includeLines": true,
  "page": 1,
  "take": 200
}
```

The response has the transactions in `result` and the number of matches in `totalHits`. `take` is at most 200 (default 20), and `take` × `page` cannot exceed 10,000.

By default, the search returns the finished transactions:

| Type | Description |
| --- | --- |
| `Sale` | A completed sale |
| `Return` | A return |
| `CanceledSale` | A sale that was canceled before it was completed |
| `CashIn` | Cash put into the drawer |
| `CashOut` | Cash taken out of the drawer |
| `Prepayment` | A prepayment on an order |
| `PrepaymentRefund` | A refund of a prepayment |

Two options change what you get:

| Field | Type | Description |
| --- | --- | --- |
| `IncludeLines` | bool | Set to `true` to get the `lines` of each transaction. Default `false` |
| `IncludeJournalEvents` | bool | Set to `true` to also get everything else the registers record, such as logins, price changes and drawer openings. Do not sum the lines of these as sales. Default `false` |

To get one type only, set `type`, for example `"type": "CashIn"`.

## Fetch new transactions

Run this for each store, for example every hour:

1.  Set `to` to the current time, and `from` to well before the previous fetch, for example 7 days.
2.  Read all pages with the same `from` and `to`. If there are more than 10,000 transactions, split the period.
3.  Match each transaction by `id`. Add the ones you do not have, and update `zReportId` on the ones you have.

The overlap is needed because `from` and `to` use the time on the register. A register that was offline sends its transactions later, with the time they were recorded. Make the overlap longer than a register can be offline, and search a longer period now and then to catch late ones.

A stored transaction does not change, except `zReportId`. It is empty until a Z-report covers the transaction.

## Use order events

To react to sales sooner, set up an [event subscription](../Integrations/events.md#setting-up-subscriptions) for order events. Filter on the order types your registers use and the status of a completed sale. With the API, the filter looks like this:

```json
{
  "filters": {
    "classNames": ["Order"],
    "subClassNames": ["Pos"],
    "statuses": ["Completed"]
  }
}
```

Replace `Pos` and `Completed` with your own [order type and status](order-config.md#order-types). The event has the order ID in `objectId`. Search with `storeId` and `orderId` to get the transactions of the order. The event can arrive before the register has sent the transaction, so try again if the result is empty.

`CashIn`, `CashOut` and `CanceledSale` have no order, so they give no order event. Fetch them with the search. Keep the regular fetch running also when you use events.

For all fields, see the [swagger documentation](https://api.omnium.no/documentation/index.html).
