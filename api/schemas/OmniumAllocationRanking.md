# OmniumAllocationRanking

The plans in order under one profile, best first.

**Fields:**

- `profileKey`: string, nullable — The key of the profile that ranks the plans, for example Balanced
- `selectedPlanId`: string, nullable — The plan this profile would choose
- `plans`: List<[`OmniumAllocationRankedPlan`](OmniumAllocationRankedPlan.md)>, nullable — The plans with their scores under this profile, best first
