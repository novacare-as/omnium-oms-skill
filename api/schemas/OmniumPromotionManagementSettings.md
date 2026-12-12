# OmniumPromotionManagementSettings

Settings for promotions.

**Fields:**

- `isEnabled`: boolean — When true, the promotion engine runs on each cart update.
- `sortMultibuyItemsDescending`: boolean — When calculating multi-buy promotions, products will be sorted in descending order (by price). The default is ascending.
- `populatePromotionsFromPrices`: boolean — When true, Omnium sets the promotion IDs of a product and its variants from the promotion IDs of their prices when it enriches the product.
- `tagSettings`: List<[`OmniumDatePlannerSettings`](OmniumDatePlannerSettings.md)>, nullable — The tags that users can set on promotions and campaigns. The promotion calendar shows promotions with a tag in the color of the tag.
- `hiddenInCalendarTags`: List<string>, nullable — Promotions and campaigns with one of these tags are hidden in the promotion calendar until the user shows them.
- `promotionListDefaultView`: string, nullable — The view the promotion list opens in: "Active", "Upcoming", "Inactive" or "All".
- `promotionListStartedWithinDays`: integer (int32), nullable — When the promotion list opens its "Active" view, the Valid from filter is pre-filled with this many days back, which keeps long-running "always on" promotions out of the way until the user moves or clears the date. Unset or zero leaves the filter empty.
- `hiddenInListTags`: List<string>, nullable — Promotions tagged with any of these are left out of the promotion list by default: the tags are pre-filled in its Excluded tags filter, where the user can remove them, and the "All" view shows every promotion.
- `defaultProperties`: List<[`OmniumDefaultPropertyItem`](OmniumDefaultPropertyItem.md)>, nullable — Property definitions that Omnium adds to promotions when they are edited.
- `defaultRoundingPolicy`: string, nullable — Default rounding policy key applied to newly created promotions. The key must match a Key in RoundingSettings.RoundingPolicies. Used to pre-fill the rounding policy when a new promotion is created; the user can still override it per promotion.
- `isPromotionToRegularPriceConversionEnabled`: boolean — When enabled, promotions with a ConvertToRegularPriceAt date will be automatically converted to regular prices by the scheduled task.
- `promotionConversionTag`: string, nullable — The tag label to apply to converted prices (e.g. "Expired", "Siste sjanse"). If not set, defaults to "Expired".
- `campaignStatuses`: List<[`OmniumCampaignStatusConfig`](OmniumCampaignStatusConfig.md)>, nullable — Configurable campaign statuses with workflow steps. When null or empty, falls back to the four default statuses (Planning, Active, Completed, Archived).
- `useBestPriceForCustomer`: boolean — When enabled, the promotion engine evaluates multiple ordering strategies and selects the combination that gives the customer the best (lowest) price, rather than strictly following promotion priority order.
- `promotionApprovalEnabledStoreIds`: List<string>, nullable — Stores that require per-scope promotion approval. Promotions targeting one of these stores require an explicit per-store approval before they take effect for that store.
- `promotionApprovalEnabledStoreGroupIds`: List<string>, nullable — Store groups that require per-scope promotion approval. Approval can be recorded at the group level and cascades to every store in the group (unless a more-specific store-level decision exists).
- `promotionApprovalEnabledMarketIds`: List<string>, nullable — Markets that require per-scope promotion approval. Approval can be recorded at the market level and cascades to every store in the market (unless a more-specific store- or group- level decision exists). All three lists empty disables the approval flow entirely.
- `campaignReadAccessMonths`: integer (int32), nullable — Limits what a user who only has read access to the Promotions area sees: campaigns and promotions are returned only when their validity window overlaps this many months back and forward from today. Unset or zero means no limit. Users with any write right on Promotions, users holding the store opt-in or approval feature, and admins always see everything, and the public API is not affected.
- `ruleBasedPromotions`: [`OmniumRuleBasedPromotionSettings`](OmniumRuleBasedPromotionSettings.md)
