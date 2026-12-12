# OmniumReturnTypeCharge

A fee for a return type in one currency.

**Fields:**

- `currency`: string, nullable — The currency of the fee. The return dialog uses the fee in the billing currency of the order.
- `amount`: string, nullable — The fee amount, written as a number. When the user selects the return type in the return dialog, the fee is deducted from the return total as a return charge, and the user can change it.
