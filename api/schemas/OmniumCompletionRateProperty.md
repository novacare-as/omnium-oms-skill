# OmniumCompletionRateProperty

A field or property that gives points to the completion rate when it has a value.

**Fields:**

- `name`: string, nullable — The name of the built-in product field, such as `Name` or `Brand`, or the key of the product property.
- `points`: integer (int32) — The points that a product gets when the field has a value.
- `isEnabled`: boolean — The field counts in the completion rate. When off, it gives no points and is not required.
- `isRequired`: boolean — When the field is empty, the product gets no points from the group and its completion status is not valid.
