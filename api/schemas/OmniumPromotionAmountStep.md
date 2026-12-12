# OmniumPromotionAmountStep

A step that gives a fixed discount amount when a total reaches a limit.

**Fields:**

- `amount`: number (decimal) — The fixed discount amount awarded when the order net total reaches AmountLimit.
- `amountLimit`: number (decimal) — The order net total threshold (lower limit) that must be reached for this step's Amount to apply.
- `marketId`: string, nullable — The ID of the market of the step.
- `currency`: string, nullable — The currency code of the step. Omnium uses the steps in the currency of the order.
