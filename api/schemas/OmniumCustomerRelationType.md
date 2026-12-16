# OmniumCustomerRelationType

A type of relation between two customers.

**Fields:**

- `name`: string, nullable — The name of the type, which customer relations give as their `RelationType`.
- `isInvoiceReceiver`: boolean — The customer selector offers the billing addresses of related customers that have a relation of this type.
- `isGoodsReceiver`: boolean — Orders and carts offer the delivery addresses of related customers that have a relation of this type.
- `isKickbackReceiver`: boolean — A customer related through a relation of this type can receive the kickback of the customer's carts. When a type is flagged, the customer contexts from other relation types cannot; when none is, every business customer context can. The first such relation names the primary club: the default kickback receiver when the sales channel has not chosen one and the lines do not single out a club.
