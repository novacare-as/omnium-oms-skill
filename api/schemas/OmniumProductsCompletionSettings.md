# OmniumProductsCompletionSettings

The groups of fields and properties that give points to the completion rate of a product. The completion rate is
the points of the filled-in fields as a percentage of the points of all enabled fields.

**Fields:**

- `requiredFields`: [`OmniumCompletionPropertyType`](OmniumCompletionPropertyType.md)
- `defaultPropertiesStatus`: [`OmniumCompletionPropertyType`](OmniumCompletionPropertyType.md)
- `productTypeStatus`: List<[`OmniumCompletionPropertyType`](OmniumCompletionPropertyType.md)>, nullable — Fields and properties for each product type. A group counts only for products of its type.
