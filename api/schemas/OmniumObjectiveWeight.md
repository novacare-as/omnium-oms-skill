# OmniumObjectiveWeight

One objective's contribution to a profile, in a ranking tier.

**Fields:**

- `key`: string, nullable — The key of the objective: SplitCount, ShippingCost, Distance, DeliveryProbability, WarehousePriority, CurrentWarehouse, RulePreference, CentralWarehouse, Emissions or PriorityInventory. The key ignores case.
- `weight`: number (decimal) — The weight of the objective in its tier. The tier score is the weighted mean of the objective scores in that tier.
- `tier`: integer (int32) — Ranking tier. Tier 1 decides first; only plans that tie within the profile's epsilon on tier 1 are compared on tier 2, and so on. Leaving every objective on tier 1 gives a plain weighted sum.
- `parameters`: Dictionary<string, string>, nullable — Parameters of the objective as invariant text, for example `DepthFactor` of DeliveryProbability. Keys ignore case, and an empty value uses the default of the objective.
