# OmniumPromotion

A promotion: the discount rules, and where and for whom they apply.

**Fields:**

- `id`: string, nullable — The ID of the promotion.
- `number`: string, nullable — Optional short, human-friendly promotion number from the tenant's promotion number series. Null when the tenant has no series configured.
- `name`: string, nullable — The name of the promotion. Omnium uses it as the discount name on the order when the promotion has no translated title for the market of the order.
- `title`: string, nullable — The title of the promotion.
- `description`: string, nullable — The description of the promotion.
- `activeFrom`: string (date-time) — When the promotion starts.
- `activeTo`: string (date-time) — When the promotion ends.
- `costPriceActiveFrom`: string (date-time), nullable — Optional start date for cost prices on the linked price list (PriceListPromotion). If null, ActiveFrom is used.
- `costPriceActiveTo`: string (date-time), nullable — Optional end date for cost prices on the linked price list (PriceListPromotion). If null, ActiveTo is used.
- `storeCostPriceActiveFrom`: string (date-time), nullable — Optional start date for store cost prices on the linked price list (PriceListPromotion). If null, ActiveFrom is used.
- `storeCostPriceActiveTo`: string (date-time), nullable — Optional end date for store cost prices on the linked price list (PriceListPromotion). If null, ActiveTo is used.
- `markets`: List<string>, nullable — The IDs of the markets that the promotion applies to.
- `marketGroups`: List<string>, nullable — The IDs of the market groups that the promotion applies to.
- `storeGroups`: List<string>, nullable — The IDs of the store groups that the promotion applies to.
- `stores`: List<string>, nullable — The IDs of the stores that the promotion applies to.
- `excludedStores`: List<string>, nullable — The IDs of the stores that the promotion does not apply to.
- `excludedStoreGroups`: List<string>, nullable — The IDs of the store groups that the promotion does not apply to.
- `filterOnWarehouseStores`: boolean — When true, Omnium compares the stores and store groups with the warehouse of each shipment on the order. The promotion then applies only to the lines in shipments from those warehouses.
- `customerGroups`: List<[`OmniumCustomerGroupReference`](OmniumCustomerGroupReference.md)>, nullable — The customer groups that the promotion applies to.
- `privateCustomerIds`: List<string>, nullable — The IDs of the private customers that the promotion applies to.
- `businessCustomerIds`: List<string>, nullable — The IDs of the business customers that the promotion applies to.
- `promotionTranslations`: List<[`OmniumPromotionTranslation`](OmniumPromotionTranslation.md)>, nullable — The title and description of the promotion per market.
- `deactivated`: boolean — When true, the promotion is deactivated.
- `priority`: integer (int32) — The priority of the promotion. Omnium processes order line promotions with a lower value first.
- `promotionService`: string, nullable — The service that calculates the promotion: OrderLinePromotionService, ShippingPromotionService or OrderPromotionService.
- `promotionData`: [`OmniumPromotionType`](OmniumPromotionType.md)
- `couponCode`: string, nullable — The coupon code of the promotion.
- `additionalCoupons`: List<[`OmniumPromotionCoupon`](OmniumPromotionCoupon.md)>, nullable — More coupon codes for the promotion.
- `canBeCombinedWithOtherPromotions`: boolean — When true, the promotion can be combined with other promotions.
- `alwaysApply`: boolean — When true, the promotion applies to an order line even when the line already has discounts from other promotions.
- `customerClubMembersOnly`: boolean — When true, only customer club members get the promotion.
- `customerClubTierIds`: List<string>, nullable — Limits the promotion to customer club members with one of these tiers. When empty, all members get it.
- `tenantId`: string, nullable — The ID of the tenant.
- `indexIdentifier`: string, nullable, read-only — The ID of the promotion in the search index. It is the same as Id.
- `createdDate`: string (date-time), nullable — When the promotion was created.
- `updatedDate`: string (date-time), nullable — When the promotion was last updated.
- `userId`: string, nullable — User ID of whoever created the promotion. Captured by Omnium on create; read-only.
- `userName`: string, nullable — Display name of whoever created the promotion. Captured by Omnium on create; read-only.
- `orderTypes`: List<string>, nullable — The order types that the promotion applies to.
- `tags`: List<string>, nullable — The tags of the promotion. Other promotions refer to them in CanNotBeCombinedWithTags and CanOnlyBeCombinedWithTags.
- `canNotBeCombinedWithTags`: List<string>, nullable — The promotion is not applied to an order line that already has a discount from a promotion with one of these tags.
- `canOnlyBeCombinedWithTags`: List<string>, nullable — When the order line already has discounts, the promotion is applied only if each of them comes from a promotion with one of these tags. An order line without discounts is not affected by this rule.
- `requireCombinationWithTags`: boolean — Order line promotions other than price list promotions; ignored for the other types. Makes canOnlyBeCombinedWithTags strict: the promotion is applied only to an order line that already has a discount from a promotion with one of those tags, and only if every discount on the line comes from a promotion with one of them. Has no effect without canOnlyBeCombinedWithTags. A promotion with this set generates no product prices.
- `properties`: List<[`OmniumPropertyItem`](OmniumPropertyItem.md)>, nullable — Custom properties.
- `priceFilterMode`: string, nullable — Controls how the promotion filters products based on price type: None (default, no filtering), Exclude, or Include.
- `priceTypeFilter`: string, nullable — Comma-separated flags indicating which price types to filter: Discounted, MemberPrice, or both (Discounted, MemberPrice). Used with PriceFilterMode.
- `useDiscountedPriceAsBase`: boolean — When true, the promotion discount is calculated from the discounted price instead of the original price.
- `useMemberPriceAsBase`: boolean — When true, the promotion discount is calculated from the product's member (customer club) price. Other campaigns' prices are never used as the base; products without a member price fall back to the ordinary price. Takes precedence over UseDiscountedPriceAsBase.
- `convertToRegularPriceAt`: string (date-time), nullable — When set, indicates when the promotion price should be automatically converted to a regular price with a "Last Chance" label. Typically set to promotion start date + 30 days.
- `isConvertedToRegularPrice`: boolean — Whether this promotion has been converted to a regular price with Last Chance flag.
- `convertedToRegularPriceAt`: string (date-time), nullable — When the conversion to regular price was executed.
- `forceGeneratePrices`: boolean, nullable — When true, price records are generated even if the promotion has coupon codes or order type restrictions. false and null both use default behavior.
- `excludeFromLowestPriceHistory`: boolean, nullable — When true, prices generated by this promotion are excluded from the lowest price history calculation. false and null both use default behavior (included).
- `createPriceList`: boolean, nullable — When true, a price list is automatically created with the same ID as the promotion. The price list stores planning/budget data for non-PriceListPromotion types.

**Used directly by endpoints in:**

- [Promotions](../endpoints/promotions.md)
