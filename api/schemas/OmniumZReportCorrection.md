# OmniumZReportCorrection

The corrections of one type during a register period: their number and amount.

**Fields:**

- `type`: string, nullable — The type of correction, e.g. Removed, QuantityReduced, PriceOverride or VatChange.
- `count`: integer (int32) — The number of corrections.
- `amount`: number (decimal) — The amount of the corrections.
