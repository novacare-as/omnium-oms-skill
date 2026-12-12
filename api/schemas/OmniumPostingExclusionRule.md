# OmniumPostingExclusionRule

A rule that excludes matching orders' sales and/or return side from Web-Fulfillment
accounting postings. Within a rule, non-empty lists are AND'ed (an empty list matches
anything); multiple rules are OR'ed. Applies only to the web-fulfillment flow, never
the POS Z-report flow.

**Fields:**

- `name`: string, nullable — Optional admin-facing label describing the rule's intent.
- `isActive`: boolean — Only an active rule excludes orders.
- `marketGroupIds`: List<string>, nullable — Matches when the market of the order belongs to one of these market groups. Matching ignores case.
- `marketIds`: List<string>, nullable — Matches when the order is in one of these markets. Matching ignores case.
- `storeGroupIds`: List<string>, nullable — Matches when the store of the order belongs to one of these store groups. The store is the store of the order, or the store of the posting when the order has none.
- `storeIds`: List<string>, nullable — Matches when the store of the order is one of these stores. The store is the store of the order, or the store of the posting when the order has none.
- `orderTypes`: List<string>, nullable — Matches when the order has one of these order types. Matching ignores case.
- `orderStatuses`: List<string>, nullable — Matches when the order has one of these statuses. Matching ignores case.
- `paymentMethodNames`: List<string>, nullable — Matches when ANY real-money payment on the order uses one of these payment method names.
- `tags`: List<string>, nullable — Matches when the order has ANY of these tags.
- `excludedTags`: List<string>, nullable — The rule never matches an order that has ANY of these tags, even when the order has one of the tags in `tags` and matches every other list. Empty = no order is ruled out.
- `transactionTypes`: List<string>, nullable — Which side(s) of a matching order to exclude — "Sales" and/or "Return" (see `PostingExclusionTransactionTypes`). Empty = both sides.
