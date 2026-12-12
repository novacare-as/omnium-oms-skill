# OmniumCustomerRelationType

A type of relation between two customers.

**Fields:**

- `name`: string, nullable — The name of the type, which customer relations give as their `RelationType`.
- `isInvoiceReceiver`: boolean — The customer selector offers the billing addresses of related customers that have a relation of this type.
- `isGoodsReceiver`: boolean — Orders and carts offer the delivery addresses of related customers that have a relation of this type.
- `isKickbackReceiver`: boolean — A relation of this type names the customer's primary club: the default kickback receiver of the customer's carts when the relation becomes a customer context and the sales channel has not chosen a receiver.
