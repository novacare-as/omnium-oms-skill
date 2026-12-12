# OmniumPaymentAuthSettings

Credentials of a payment type for one store. A field left empty falls back to the credentials
of the payment type itself.

**Fields:**

- `storeId`: string, nullable — Id of the store these credentials apply to
- `merchantId`: string, nullable — Merchant ID (Customer ID from payment provider)
- `clientId`: string, nullable — Client ID at payment provider
- `apiToken`: string, nullable — Token for authentication with payment provider
- `subscriptionKey`: string, nullable — Subscription key from payment provider
