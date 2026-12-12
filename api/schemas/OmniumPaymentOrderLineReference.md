# OmniumPaymentOrderLineReference

References an order line item associated with a payment.
Used to correlate credit/refund payments with specific line items on return orders.

**Fields:**

- `lineItemId`: string, nullable — The line item ID this payment is associated with.
- `amount`: number (decimal), nullable — The part of the payment amount that belongs to this line item. Set on a credit of order lines, where the credited amount is shared over the lines by their value; the amounts of one payment add up to its amount. Null when the payment does not split its amount per line.
