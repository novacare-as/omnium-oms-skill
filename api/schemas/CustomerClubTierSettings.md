# CustomerClubTierSettings

Settings for customer club tiers.

**Fields:**

- `isEnabled`: boolean — When true, Omnium uses customer club tiers.
- `programs`: List<[`OmniumCustomerClubTierProgram`](OmniumCustomerClubTierProgram.md)>, nullable — The tier programs. Omnium selects the program of a member by market, then by market group, and then the program without markets and market groups.
