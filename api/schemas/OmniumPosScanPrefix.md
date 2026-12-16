# OmniumPosScanPrefix

A barcode prefix the In-Store App recognises when a code is scanned.

**Fields:**

- `prefix`: string, nullable — The text a scanned code starts with.
- `type`: [`OmniumPosScanPrefixType`](OmniumPosScanPrefixType.md)
- `validFrom`: string (date-time), nullable — The time from which the prefix applies to printing. Scanning recognises the prefix whatever this is.
- `minLength`: integer (int32), nullable — The fewest characters a scanned code with this prefix has, the prefix included. A shorter code is not taken for this prefix, so a product barcode that happens to start with the same digits is still sold. No limit when empty.
- `maxLength`: integer (int32), nullable — The most characters a scanned code with this prefix has, the prefix included. A longer code is not taken for this prefix. No limit when empty.
