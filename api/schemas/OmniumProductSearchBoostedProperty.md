# OmniumProductSearchBoostedProperty

A field and its weight in free-text product searches.

**Fields:**

- `propertyName`: string, nullable — The name of the field.
- `boostValue`: number (double) — How much a match in the field counts.
- `isSearchable`: boolean — When true, free-text searches search this field.
