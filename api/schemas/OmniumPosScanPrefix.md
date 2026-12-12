# OmniumPosScanPrefix

A barcode prefix the In-Store App recognises when a code is scanned.

**Fields:**

- `prefix`: string, nullable — The text a scanned code starts with.
- `type`: [`OmniumPosScanPrefixType`](OmniumPosScanPrefixType.md)
- `validFrom`: string (date-time), nullable — The time from which the prefix applies to printing. Scanning recognises the prefix whatever this is.
