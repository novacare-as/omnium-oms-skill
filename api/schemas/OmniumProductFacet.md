# OmniumProductFacet

A field that product searches count in the results.

**Fields:**

- `name`: string, nullable — The field, for example Brand, Color or a property key.
- `type`: string, nullable — The type of the facet. Use Terms for built-in fields.
- `isCustomProperty`: boolean, nullable — Will fetch facet from property list even is there is a matching name in the
