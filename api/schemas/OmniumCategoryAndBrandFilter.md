# OmniumCategoryAndBrandFilter

Filters that select the products that a promotion applies to.

**Fields:**

- `categories`: List<[`OmniumProductCategory`](OmniumProductCategory.md)>, nullable — Products in one of these categories qualify.
- `requiredCategories`: List<[`OmniumProductCategory`](OmniumProductCategory.md)>, nullable — When set, a product must be in one of these categories to qualify.
- `excludedCategories`: List<[`OmniumProductCategory`](OmniumProductCategory.md)>, nullable — Products in one of these categories do not qualify.
- `brands`: List<string>, nullable — When set, a product must have one of these brands to qualify.
- `excludedBrands`: List<string>, nullable — Products with one of these brands do not qualify.
- `products`: List<[`OmniumPromotionProduct`](OmniumPromotionProduct.md)>, nullable — Products and variants that qualify.
- `excludedProducts`: List<[`OmniumPromotionProduct`](OmniumPromotionProduct.md)>, nullable — Products and variants that do not qualify.
- `seasons`: List<string>, nullable — When set, a product must have one of these seasons to qualify.
- `excludedSeasons`: List<string>, nullable — Products with one of these seasons do not qualify.
- `properties`: List<[`OmniumPropertyItem`](OmniumPropertyItem.md)>, nullable — When set, a product must have all of these properties (the same key and value) to qualify.
- `excludedProperties`: List<[`OmniumPropertyItem`](OmniumPropertyItem.md)>, nullable — Products with one of these properties (the same key and value) do not qualify.
