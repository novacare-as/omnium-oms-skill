# OmniumAllocationRankedPlan

A plan's standing under one profile.

**Fields:**

- `planId`: string, nullable — The ID of the plan, as in the plans of the result
- `score`: number (decimal) — Lower is better
- `labels`: List<string>, nullable — What this plan is best at, for showing a customer: Recommended, FewestShipments, Cheapest, Closest or MostLikelyToDeliver
- `breakdown`: Dictionary<string, number (decimal)>, nullable — Score per objective, from 0 to 1 with lower being better, for explaining the order
