# OmniumPaymentSettings

The settings of a payment method and the payment provider that it uses.

**Fields:**

- `name`: string, nullable — Payment settings name
- `paymentMethodName`: string, nullable — Unique name to identify the payment product. This value should match what the sales channel adds to an order and sends to OMS.
- `providerName`: string, nullable — Provider to be used
- `displayName`: string, nullable — Payment provider display name in GUI
- `merchantId`: string, nullable — Merchant ID (Customer ID from payment provider)
- `apiToken`: string, nullable — Token for authentication with payment provider
- `username`: string, nullable — Username for logging in at the payment provider, for providers that need a merchant login
- `password`: string, nullable — Password for logging in at the payment provider, for providers that need a merchant login
- `clientId`: string, nullable — Client ID at payment provider
- `baseUrl`: string, nullable — Base URL at payment provider
- `authorizationBaseUrl`: string, nullable — Base URL at payment provider for authorization
- `isDebugMode`: boolean — Debug mode: the requests the provider sends and the answers it gets are logged, with their headers and bodies. It has effect only in the environments Local, Development and Test, never in production.
- `logoUrl`: string, nullable — Url to logo image for provider (used in GUI)
- `vueTemplate`: string, nullable — Custom Vue template for payment provider in OMS
- `isEmptyPayment`: boolean — True if payment should not be handled by workflow in OMS
- `displayInCart`: boolean — True if payment provider should be available to create payments in GUI
- `editable`: boolean — True if payment should be editable in GUI
- `enableUpdateAuthorizationAmount`: boolean — True if authorization amount can be updated from GUI
- `enableExtendAuthorizationTime`: boolean — True if authorization time can be extended from GUI
- `authorizationTimeInDays`: integer (int32) — Default expiration time in days for authorization amount
- `hidden`: boolean — True if payment should be hidden in GUI
- `displayInPos`: boolean — True if payment should be available for selection in the in-store (POS) app. Default is false — must be explicitly enabled per payment type.
- `allowRefundInPOS`: boolean, nullable — Whether this payment method can be used as a refund method in the in-store (POS) return flow. Null means not configured, which is treated as allowed — a tenant that enables the refund picker for one method must not silently lose every other method. Only an explicit false excludes. Further narrowed per store/market via Omnium.Public.Settings.Models.OmniumPaymentSettings.RefundValidForStores / Omnium.Public.Settings.Models.OmniumPaymentSettings.RefundValidForMarkets.
- `validOnMarkets`: List<string>, nullable — List of available markets. If null, all markets are available.
- `validForStores`: List<string>, nullable — List of available stores. If null, all stores are available.
- `refundValidForMarkets`: List<string>, nullable — List of markets where this payment method can be used as a POS refund method. If null, all markets already valid for this method (Omnium.Public.Settings.Models.OmniumPaymentSettings.ValidOnMarkets) allow refunds. Only consulted when Omnium.Public.Settings.Models.OmniumPaymentSettings.AllowRefundInPOS is true.
- `refundValidForStores`: List<string>, nullable — List of stores where this payment method can be used as a POS refund method. If null, all stores already valid for this method (Omnium.Public.Settings.Models.OmniumPaymentSettings.ValidForStores) allow refunds. Only consulted when Omnium.Public.Settings.Models.OmniumPaymentSettings.AllowRefundInPOS is true.
- `isOnlinePaymentProvider`: boolean — True if this payment method is an online/paylink-style provider (e.g. Walley, Klarna, Stripe, PayPal, Adyen) as opposed to an in-store settlement method (Cash, a card terminal). Default is false — must be explicitly enabled per payment type. When the ORIGINAL payment on an order used a payment method with this flag set, the POS return flow's refund-method choices are restricted to: that same method, or any method that does NOT have this flag set (Cash, terminal, gift card). You cannot refund money collected through one online provider by pushing it out through an unrelated one.
- `refundMustUseSameProvider`: boolean — True when a refund against a payment taken by this provider must be issued back through this same provider, with no in-store fallback. Set it for providers whose agreement requires the money to return to the instrument it came from; leave it off to let the cashier hand back cash or credit the card terminal instead. Only consulted for methods where `IsPaylink()` is true.
- `disableTransactions`: boolean — True if payment should not be able to create new transactions
- `requiresCredit`: boolean — True if payment cannot be used without available customer credit
- `termsUrl`: string, nullable — Url to payment terms for provider
- `subscriptionKey`: string, nullable — Subscription key from payment provider
- `fallbackUrl`: string, nullable — Fallback url from payment provider
- `readOnly`: boolean — True if payment is read only
- `getDetailsFromProvider`: boolean — True if provider can send payment details
- `properties`: List<[`OmniumPropertyItem`](OmniumPropertyItem.md)>, nullable — Custom properties
- `creditPriority`: integer (int32) — Used as sort order for credit payments. If order has more than one payment, this is used to decide which payment to credit first on a return. Low value is high priority
- `capturePriority`: integer (int32) — Used as sort order for capture payments. If order has more than one payment, this is used to decide in which order payments are captured. Low value is high priority
- `paymentProviderFee`: number (decimal) — Payment provider fee (in percent). Used in payment reports.
- `enableDirectCapture`: boolean, nullable — If payment provider, supprt direct capture. Only enabled in Authorize.net for now.
- `bonusPointsApplyMode`: [`OmniumBonusPointsApplyMode`](OmniumBonusPointsApplyMode.md)
- `refundToOriginalSalesStore`: boolean — When true, returns of orders paid with this method book their accounting lines (sales reversal, refund VAT and refund payment) against the original order's store instead of the return warehouse. Use for providers that settle to the selling store.
- `isZeroOrLessCreditAllowed`: boolean — True if payment credit is allowed for amount set to 0 or less. Negative amount will automatically be adjusted to 0.
- `isZeroOrLessCreditNotSentToProvider`: boolean — True if credit is allowed for amount set to 0 or less and added as a payment, but not sent to the payment provider
- `createCreditReturn`: boolean, nullable — If credits without orderlines are to be exported to IPaymentExporters and return order forms are to be created.
- `authSettings`: List<[`OmniumPaymentAuthSettings`](OmniumPaymentAuthSettings.md)>, nullable — Credentials per store, for chains with a provider agreement per store. Resolved by `IPaymentSettingsSelector`; the credentials above are the fallback.
- `allowCrossStoreTransactions`: boolean — True if the provider accepts a transaction on a payment from another store than the one that took it, so a capture or refund for a shipment uses the credentials of the shipment's warehouse. When false, every transaction uses the credentials of the store that took the payment, as a provider like Vipps requires.
- `capabilities`: [`OmniumPaymentProviderCapabilities`](OmniumPaymentProviderCapabilities.md)
