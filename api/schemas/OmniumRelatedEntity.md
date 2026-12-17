# OmniumRelatedEntity

A typed link from a cart or order to another entity it depends on, e.g. an order added to a POS sale
("PaysFor") and, on that order, the POS order that paid for it ("PaidBy"), or a customer the cart is also
priced for ("CustomerContext") and the business customer a sale is attributed to for kickback ("KickbackReceiver").

**Fields:**

- `type`: string, nullable — How the linked entity relates to this one: "PaysFor", "PaidBy", "CustomerContext" or "KickbackReceiver"
- `entity`: string, nullable — Kind of entity referenced: "Order", "BusinessCustomer" or "PrivateCustomer"
- `id`: string, nullable — ID of the referenced entity
- `reference`: string, nullable — Human readable reference, e.g. the order number or the customer name, for display without loading the entity
- `groups`: List<string>, nullable — Group IDs of the referenced entity when the link was made, e.g. the customer groups of a customer context. Set by Omnium; a value sent to PUT /api/cart/{cartId}/Contexts is ignored.
- `isManuallyAdded`: boolean — True when the link was sent to the API or chosen in the Omnium UI rather than derived by Omnium. A kickback receiver that was chosen stays while its club is a context; one Omnium derived follows the cart's lines. Set by Omnium on the links it stores.
- `isKickbackExcluded`: boolean — On a "CustomerContext" link: true when the customer cannot be the kickback receiver. Omnium sets it when the tenant flags relation types as kickback receiver and the cart customer has no relation of a flagged type to this customer. Set by Omnium; a value sent to PUT /api/cart/{cartId}/Contexts is ignored.
- `created`: string (date-time), nullable — When the link was created

**Used directly by endpoints in:**

- [Carts | Update](../endpoints/carts/update.md)
