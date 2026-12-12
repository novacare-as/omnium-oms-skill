# OmniumRoundingPolicy

A named set of rules that rounds a price. Promotions and discounts refer to the policy by its key and round
the discounted price with it.

**Fields:**

- `key`: string, nullable — The unique key of the policy. A promotion selects the policy by this key, and the match is case-sensitive.
- `label`: string, nullable — The display name of the policy.
- `rules`: List<[`OmniumRoundingRangeRule`](OmniumRoundingRangeRule.md)>, nullable — The rules of the policy. Omnium uses the first rule whose price range contains the price. Without a matching rule the price stays as it is.
