# OmniumInheritablePropertyItem

A property of a product type.

**Fields:**

- `valueOptions`: List<string>, nullable — The values that users can select for the property.
- `isCustomValueOptionAllowed`: boolean — When true, users can enter a value that is not in ValueOptions.
- `isMultiSelectEnabled`: boolean — When true, users can select more than one value.
- `readOnly`: boolean — When true, users cannot change the property.
- `variantsInheritValue`: boolean — When true, the variants get the value from the product.
- `siblingsInheritValue`: boolean — When true, the sibling products get the value from the parent product.
- `productLanguagesInheritValue`: boolean — When true, the language versions of the product get the value.
- `key`: string, nullable — The key of the property.
- `value`: string, nullable — The default value of the property.
- `valueType`: string, nullable — The type of the value.
- `keyGroup`: string, nullable — The group of the property.
- `items`: List<[`OmniumPropertyItemValue`](OmniumPropertyItemValue.md)>, nullable — The sub-values of the property, so one property holds a record of several values, for example a material with its share of the product.
- `propertyOptionGroup`: string, nullable — The name of a centrally managed property option group whose values users can select. When set, it comes before `ValueOptions`.
- `sortOrder`: integer (int32), nullable — The position of the property when Omnium lists the properties of a product: lower numbers first, and a key group by the lowest number among its properties. Properties without a number follow, by key. A product type property without a number uses the number of the default property with the same key.
