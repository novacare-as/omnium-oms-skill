# OmniumOrderLinePropertyItem

A property to fill on an order line for a product type.

**Fields:**

- `key`: string, nullable — Property key
- `value`: string, nullable — Property value
- `valueType`: string, nullable — Data type (Number, Xhtml, String, DateTime, Boolean, etc)
- `keyGroup`: string, nullable — For grouping properties
- `items`: List<[`OmniumPropertyItemValue`](OmniumPropertyItemValue.md)>, nullable — Sub-properties of this property, so one property holds a record of several values, e.g. a material with its share of the product. Supported on products and product variants, where they are searchable through the Property, IncludedProperties and ExcludedProperties product search filters: every requested item must match on the same property. Other entities store them with the property.
- `valueOptions`: List<string>, nullable — For predefined options (multiselect)
- `isCustomValueOptionAllowed`: boolean — Allow adding custom values.
- `isMultiSelectEnabled`: boolean — Only relevant for the "DropDown" valueType. If true, multiple values can be selected.
- `readOnly`: boolean — Make property read only
- `propertyOptionGroup`: string, nullable — Name of a centrally managed PropertyOption group whose values should populate this dropdown. When set, takes precedence over ValueOptions.
- `info`: string, nullable — A short description that the UI shows under the property. Can be plain text or a translation key.
- `infoTranslateKey`: string, nullable — The translation key of the description. When it has a translation, the UI shows it instead of `Info`.
- `connectors`: List<string>, nullable — The connectors that the property is for. The workflow step editor offers the property only when the step's connector is one of these. Null or empty means every connector.
- `isRequired`: boolean — The property must have a value before the product can be added to the cart.
