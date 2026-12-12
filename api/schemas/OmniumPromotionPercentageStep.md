# OmniumPromotionPercentageStep

A step that gives a percentage discount when the total of the matching order lines reaches an amount.

**Fields:**

- `percentage`: number (decimal) — The discount in percent.
- `amount`: number (decimal) — The lower limit for the total of the matching order lines. The step applies when the total reaches this amount.
- `marketId`: string, nullable — The ID of the market of the step.
- `currency`: string, nullable — The currency code of the step. Omnium uses the steps in the currency of the order.
