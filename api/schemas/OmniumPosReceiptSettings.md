# OmniumPosReceiptSettings

How the In-Store App gives the customer the sales and return receipts.

**Fields:**

- `digitalReceiptEmailConsentTypes`: List<string>, nullable — Consent types (matched on `Consent.Type` of the customer) that send the receipt by e-mail without asking. A customer with one of them given gets the receipt at the e-mail of the order, or of the customer when the order has none.
- `digitalReceiptSmsConsentTypes`: List<string>, nullable — Consent types (matched on `Consent.Type` of the customer) that send the receipt by text message without asking. A customer with one of them given gets the receipt at the phone of the order, or of the customer when the order has none.
