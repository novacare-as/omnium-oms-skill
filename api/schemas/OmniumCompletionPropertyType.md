# OmniumCompletionPropertyType

A group of fields or properties that give points to the completion rate.

**Fields:**

- `id`: string, nullable — The product type that the group is for, in `ProductTypeStatus`.
- `isEnabled`: boolean — The group counts in the completion rate. When off, its fields give no points.
- `sumPoints`: integer (int32) — The sum of the points of the fields in the group. The settings page calculates it. The product page shows the completion status only when an enabled group has a sum above 0.
- `properties`: List<[`OmniumCompletionRateProperty`](OmniumCompletionRateProperty.md)>, nullable — The fields or properties in the group, with their points.
