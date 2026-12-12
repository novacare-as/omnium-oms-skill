# OmniumAllocationZone

A named postal-code zone for allocation distance. Two places in the same zone count as near each other.

**Fields:**

- `name`: string, nullable — The name of the zone.
- `ranges`: List<[`OmniumZipCodeRange`](OmniumZipCodeRange.md)>, nullable — The postal-code ranges that make up the zone.
