# Invoice a Third Party in the In-Store App

Source: https://docs.omnium.no/docs/configuration/in-store-invoice-recipient

> Set up an invoice payment type so a cashier can invoice a part of a sale to another business customer, and read the recipient from the order.

## Overview

A cashier can invoice a sale, or a part of it, to a business customer that is not the buyer. An example is a public agency that pays 2,000 SEK of a pair of shoes, while the customer pays the rest by card.

You set this up with **payment properties** on the invoice payment type. A payment property is a field that the In-Store app asks for when the cashier adds the payment. The property `InvoiceRecipientId` is the business customer that gets the invoice. You can add other fields that the recipient needs, such as a decision number.

The values are saved on the payment, not on the order. One sale can have invoices to several recipients.

Omnium records the invoice payment with its recipient. It does not create or send the invoice document. Read the payment from the order and create the invoice in your ERP or invoicing system. See [Read the recipient from the order](in-store-invoice-recipient.md#read-the-recipient-from-the-order).

* * *

## Set up the payment type

Go to **Configuration → Settings → Orders → Payment → Payment Types** and open the payment type that your stores use for invoices. Check these settings:

| Setting | Value |
| --- | --- |
| **Requires credit** | On. The In-Store app treats a payment type as an invoice only when this is on |
| **Display in POS** | On |
| **Hidden** | Off |
| **Vue Template** | `empty-payment` |
| **Valid on markets** | The markets that use the invoice. Empty means all markets |
| **Enabled for stores** | The stores that use the invoice. Empty means all stores |

Turn on **Requires credit** for every invoice payment type. Without it, the app does not ask for the payment properties, and it can offer to refund the invoiced amount on a card terminal when a cart is deleted.

### Add the invoice recipient

1.  Find the **Payment properties** panel at the bottom of the payment type.
2.  Select **Add invoice recipient**. Omnium adds the property `InvoiceRecipientId` with the value type `BusinessCustomer`, and makes it required.
3.  Save the payment type.

Do not change the key or the value type. With another value type, Omnium refuses every payment of this type.

If the recipient is not required, the cashier can leave it empty. The payment is then invoiced to the buyer, who must be a business customer.

### Add other fields

Add a property for each value that the recipient needs on the invoice:

| Field | Description |
| --- | --- |
| Key | The name of the property on the payment, for example `DecisionNumber` |
| Value type | Text, number, date, yes/no, dropdown and others. Omnium checks that the value fits the type. Files are not supported |
| Is required | The cashier must fill in the property before the payment is added |
| Markets | The markets that ask for the property. No market means all markets |

Use **Markets** when the countries need different fields. For example, ask for a decision number only in Sweden.

* * *

## Set up the recipient

The recipient must be a [business customer](../Customer/customer-management.md) in Omnium, and it must be active.

Omnium checks the credit of the recipient, not the credit of the buyer. The credit is the credit row for the sale's market and currency. A field that is empty there comes from the customer's own credit fields. See [B2B Credit Management](../Customer/customer-management.md#b2b-credit-management).

Omnium refuses the payment when:

*   Credit is denied for the recipient
*   The remaining credit is less than the amount
*   The credit limit is less than the amount

The amount includes other invoices to the same recipient on the same sale. A recipient without a credit limit and without a remaining credit has no limit.

Omnium does not lower the remaining credit when the cashier adds the invoice. Update `creditRemaining` on the business customer from the system that keeps the balance.

### Warn instead of refuse

Set the property `OnlyWarnOnCreditLimit` to `true` on a store to accept an invoice that is higher than the remaining credit. Omnium still refuses the payment when credit is denied or when the amount is higher than the credit limit.

* * *

## Take the payment in the app

1.  The cashier selects the invoice payment type.
2.  A dialog asks for the amount and the payment properties. When the buyer is a business customer, the dialog starts with the buyer as the recipient.
3.  The cashier selects the recipient, fills in the fields and adds the payment.
4.  The customer pays the rest with another payment method.

An invoice needs a connection to Omnium. It is not available when the register is offline.

On a register that follows the Norwegian cash register rules, an invoice must pay the whole sale. It cannot be combined with another payment.

If the buyer is a member, select the member as the customer on the cart. The sale then gives bonus to the member, also when another customer gets the invoice.

* * *

## Returns and exchanges

| Case | Result |
| --- | --- |
| Return | The invoiced part goes back to the same invoice recipient. It cannot be paid out in cash, on a card or on a gift card. The rest goes back to the customer |
| Return of more than is left on the invoice | Omnium refuses the return |
| Exchange where invoiced goods would pay for new goods | Omnium refuses the exchange. Make a return and a new sale |

* * *

## Read the recipient from the order

Get the order with the [Order API](../Order/order-api.md). The recipient and the other fields are in `properties` on the payment:

```json
{
  "orderForm": {
    "payments": [
      {
        "paymentMethodName": "Invoice",
        "transactionType": "Sale",
        "status": "Processed",
        "amount": 2000,
        "properties": [
          { "key": "InvoiceRecipientId", "value": "B100234", "valueType": "BusinessCustomer" },
          { "key": "DecisionNumber", "value": "2026-4471" },
          { "key": "InvoiceRecipientName", "value": "Example Agency" },
          { "key": "InvoiceRecipientOrgNumber", "value": "000000-0000" },
          { "key": "InvoiceRecipientAddress", "value": "Storgatan 1, 111 22 Stockholm, Sweden" },
          { "key": "InvoiceRecipientEmail", "value": "invoice@example.com" },
          { "key": "InvoicePaymentTermsDays", "value": "30" }
        ]
      },
      {
        "paymentMethodName": "Card",
        "transactionType": "Sale",
        "status": "Processed",
        "amount": 899
      }
    ]
  }
}
```

Omnium copies these values from the business customer when the payment is added. A value that the business customer does not have is left out. Later changes on the business customer do not change the payment.

| Key | Description |
| --- | --- |
| `InvoiceRecipientName` | Name of the business customer |
| `InvoiceRecipientOrgNumber` | Organization number |
| `InvoiceRecipientAddress` | Address on one line |
| `InvoiceRecipientEmail` | Email address |
| `InvoicePaymentTermsDays` | Payment terms in days |

Create one invoice for each payment that has `InvoiceRecipientId`, for the `amount` of that payment. Do not use the order total or the customer of the order.

A refund is a payment with the transaction type `Credit` and the same recipient properties. Use it to create the credit note.

* * *

## Common errors

| Message in the app | What to check |
| --- | --- |
| This payment type is not set up correctly for an invoice recipient | The property `InvoiceRecipientId` must have the value type `BusinessCustomer` |
| The invoice recipient is not a business customer in Omnium | The customer was deleted, or the ID is wrong |
| The invoice recipient is not active | Activate the business customer or select another recipient |
| Credit is denied for this customer | The credit of the recipient |
| Amount exceeds available credit | The remaining credit and the credit limit of the recipient |
| An invoice must be the only payment of the sale | The register follows the Norwegian cash register rules |

* * *

## Related pages

*   [Customer Management](../Customer/customer-management.md)
*   [Credit Limit Validator](../Carts/validation/cart-validators/credit-limit-validator.md)
*   [Fetch POS Transactions](../Order/pos-transactions.md)
