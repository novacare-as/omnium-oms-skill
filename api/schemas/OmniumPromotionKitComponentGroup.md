# OmniumPromotionKitComponentGroup

A group of components in a promotion kit.

**Fields:**

- `requiredQuantity`: integer (int32), nullable — Required quantity of items from this component group in the kit. (null == 1 or more).
- `discountedQuantity`: integer (int32) — Number of items from this component group that can be discounted in the kit (0 == discount all items).
- `categoryAndBrandFilter`: [`OmniumCategoryAndBrandFilter`](OmniumCategoryAndBrandFilter.md)
- `required`: boolean — Is this component group required to be present in the kit?
