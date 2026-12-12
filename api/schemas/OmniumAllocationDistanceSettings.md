# OmniumAllocationDistanceSettings

How allocation measures the distance between a warehouse and the delivery address. The values merge one by
one over the layers, so a null value uses the value of the layer above.

**Fields:**

- `mode`: string, nullable — See `DistanceModes`. Defaults to ZipRange.
- `maxDistanceKm`: number (double), nullable — Normalises the distance objective and can act as a hard limit through a rule.
- `zones`: List<[`OmniumAllocationZone`](OmniumAllocationZone.md)>, nullable — Named postal-code zones. Two places in the same zone count as near each other.
