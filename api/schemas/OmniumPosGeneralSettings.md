# OmniumPosGeneralSettings

In-Store App settings that belong to no single area of the app.

**Fields:**

- `scanPrefixes`: List<[`OmniumPosScanPrefix`](OmniumPosScanPrefix.md)>, nullable — Barcode prefixes the In-Store App recognises when a code is scanned. A scanned code that starts with one of them is handled as the type of the prefix instead of being looked up as a product.
