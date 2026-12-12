# OmniumRuleBasedPromotionSettings

How rule-based promotions keep the prices they generate up to date as products change.

**Fields:**

- `evaluateOnProductSave`: boolean, nullable — Checks a saved product against the rule-based promotions right away. Unset means on. Turn it off for heavy product feeds: the changed-products sweep then brings the products' promotion prices up to date instead, at the interval of its scheduled task.
- `lookAheadDays`: integer (int32), nullable — The sweeps also cover promotions that start within this many days, so their prices are in place when they start. Unset means 7.
