# OmniumPaymentConfiguration

General settings for payments.

**Fields:**

- `thirdPartyPaymentIntegration`: boolean — When true, the return dialog can credit the payment of the customer, credit shipping and add return charges, and the split order dialog can create and finish a payment. When false, credits must be done manually.
- `authorizationExpiresFacet`: boolean — When true, the order list shows a warning with the number of orders whose payment authorization expires within 5 days or has expired.
- `allowCompleteOrderWithoutPayment`: boolean — When true, the Capture payments workflow step adds a warning to an order that has no active payment. An order with a total of 0 and no active payment passes the step with a warning also when this is false. An order with a higher total and no active payment always stops the workflow with an error.
- `creditReasons`: List<[`OmniumTranslationKeys`](OmniumTranslationKeys.md)>, nullable — The reasons that a user can select when the user credits an amount on an order. Omnium saves the reason on the credit. An empty list means that no reason is asked for.
- `addPaymentTransactionNumbers`: boolean — Each payment on an order gets a payment number: the order number, a dash and a running number shared by all orders, for example 1001-57. Payments added before the setting was turned on get one the next time the order is saved.
- `isPaymentReadOnlyInCartPaymentSelector`: boolean — The Sum field is locked when a user adds a payment to a cart with a payment type that uses the EmptyPayment template, such as prepaid or gift card. The payment is then always the cart's remaining amount. Payment types with their own form are not affected.
