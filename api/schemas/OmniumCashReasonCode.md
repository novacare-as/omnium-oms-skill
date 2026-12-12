# OmniumCashReasonCode

A reason the cashier picks on a cash in or cash out in the In-Store App. Omnium.Public.Settings.Models.OmniumTranslationKeys.Id is
what the transaction stores and what the chart of accounts matches a cash reason on.
Omnium.Public.Settings.Models.OmniumTranslationKeys.TranslationKey is the text the cashier sees.

**Fields:**

- `id`: string, nullable — The ID.
- `translationKey`: string, nullable — The translation key for the text.
- `direction`: [`OmniumCashReasonDirection`](OmniumCashReasonDirection.md)
- `isCashOutSlipRequired`: boolean — True when a cash in with this code must name the cash-out slip it belongs to, so the money that comes back is tied to the money that went out. Only read on a code offered on a cash in.
