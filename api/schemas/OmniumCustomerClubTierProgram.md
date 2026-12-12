# OmniumCustomerClubTierProgram

A tier program for a set of markets.

**Fields:**

- `id`: string, nullable — The ID of the program.
- `name`: string, nullable — The name of the program.
- `marketIds`: List<string>, nullable — The markets of the program.
- `marketGroupIds`: List<string>, nullable — The market groups of the program.
- `qualifyingPeriodInDays`: integer (int32), nullable — The number of days back that Omnium counts purchases to calculate the tier of a member. A program without a value more than 0 does not change tiers.
- `tiers`: List<[`OmniumCustomerClubTier`](OmniumCustomerClubTier.md)>, nullable — The tiers of the program.
