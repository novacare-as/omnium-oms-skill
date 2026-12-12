# OmniumAllocationProfile

A named ranking policy: weighted objectives arranged in tiers. Tiers exist because a weighted sum
cannot express a lexicographic business rule. With three allowed shipments and weights 0.6 for
splits and 0.3 for distance, one far warehouse and two near warehouses both score 0.60, so the
split wins whenever it holds deeper stock — the opposite of what "fewest warehouses wins" means.
Putting split count alone in tier 1 says it outright, and stays true when the caps change.

**Fields:**

- `key`: string, nullable — The unique key of the profile. Orders, callers and `DefaultProfileKey` select the profile by this key, which ignores case. A profile with the key of a built-in profile replaces the built-in.
- `name`: string, nullable — The display name of the profile.
- `description`: string, nullable — A description of the profile.
- `objectives`: List<[`OmniumObjectiveWeight`](OmniumObjectiveWeight.md)>, nullable — The weighted objectives that score the plans, in ranking tiers.
- `tieBreakEpsilon`: number (decimal) — Plans whose tier score differs by less than this are tied on that tier and are separated by the next one.
- `split`: [`OmniumAllocationSplitSettings`](OmniumAllocationSplitSettings.md)
- `isBuiltIn`: boolean — Built-ins can be re-weighted but not deleted.
