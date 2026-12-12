# OmniumPaymentProviderCapabilities

The payment provider a payment type resolves to, and the operations the provider supports. Omnium computes
these values from the code it runs. They are not settings.

**Fields:**

- `providerKey`: string, nullable — The key the provider is resolved with: the provider name of the payment type, or its payment method name when the provider name is empty.
- `isRegistered`: boolean — True when Omnium has a payment provider registered under `providerKey`.
- `canAuthorize`: boolean — True when Omnium authorizes payments through the provider (IDoAuthorize).
- `canCreditOnCancel`: boolean — True when canceling an order credits a captured payment through the provider (IDoCreditOnCancel). The workflow step that cancels payments credits only these payments.
- `canUpdateAuthorizationOnCancel`: boolean — True when a cancel before capture updates the authorized amount to the remaining order (IDoUpdateAuthorizationOnCancel), as pay-now methods need.
- `canVerifyCapture`: boolean — True when the provider verifies a capture with the payment provider (IDoVerifyCapture).
- `canGetSettlements`: boolean — True when Omnium gets settlements from the payment provider (IDoGetSettlements).
