# OmniumCustomerClubTier

A customer club tier.

**Fields:**

- `id`: string, nullable — The ID of the tier.
- `name`: string, nullable — The name of the tier.
- `minimumAmount`: number (decimal), nullable — The purchase amount in the qualifying period that a member must reach to get this tier.
- `bonusLevel`: number (decimal), nullable — The points that members in this tier earn as a percentage of the paid amount. Empty means DefaultBonusLevel.
