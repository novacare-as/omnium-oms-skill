# Carts | Update

Source: https://api.omnium.no/documentation

> Contains endpoints for creating and modifying carts. Carts are orders that are not yet confirmed by customer. Inherits order model, but has additional properties.

Generated from the Omnium OpenAPI spec by `scripts/sync-api.ts` — do not edit by hand.
Common conventions and standard error responses (429, 500) are in `api/_INDEX.md`.

---

## `DELETE /api/Cart/{cartId}`

**Delete cart**

Operation ID: `CartDeleteCart`

**Required role:** one of `ApiOwner`, `Admin`, `CartAdmin`.

| Param | In | Type | Required | Description |
|-------|----|------|----------|-------------|
| `cartId` | path | string | Yes |  |

**Responses:**

- 204: Cart is deleted
- 404: [`ProblemDetails`](../../schemas/ProblemDetails.md) — Cart does not exist
- 409: [`ProblemDetails`](../../schemas/ProblemDetails.md) — Bonus points redeemed on the cart could not be given back to the member

---

## `POST /api/Cart/CreateCart`

**Create new empty cart**

Operation ID: `CartCreateCart`

**Required role:** one of `ApiOwner`, `Admin`, `CartAdmin`.

| Param | In | Type | Required | Description |
|-------|----|------|----------|-------------|
| `marketId` | query | string | No |  |

**Responses:**

- 201: [`OmniumCart`](../../schemas/OmniumCart.md) — New cart is returned
- 400: string — Parameters are invalid

---

## `POST /api/Cart/{cartId}/UpdateComponentsInCart/orderLineId/{orderLineId}`

**Update bundle components in cart**

Operation ID: `CartUpdateComponentsInCart`

If bundle contains components/products with variants, and they are not added when bundle is added to cart, use this endpoint to update.
Only components that are not added already, will be added. If component is added as order line already, update order line insted.

Example where one of the products in the bundle has variants. Selected variant from component will be added as order line

    POST /api/Cart/AddBundleToCart?skuId=BundleSkuId
    [
        {
            "componentId": "821cdfd1-4bf1-48fe-8944-4cc51d62bc66",
            "productId": "castelli-33221",
            "skuId": "castelli-33221-M",
            "quantity": 1
        }
    ]

**Required role:** one of `ApiOwner`, `Admin`, `CartAdmin`.

| Param | In | Type | Required | Description |
|-------|----|------|----------|-------------|
| `cartId` | path | string | Yes | Cart to update |
| `orderLineId` | path | string | Yes | Bundle order line id |

**Request body:** List<[`OmniumProductComponent`](../../schemas/OmniumProductComponent.md)> — Components to update/add as order line

**Responses:**

- 200: [`OmniumCart`](../../schemas/OmniumCart.md) — Success
- 400: string — Bad Request
- 404: string — Not Found

---

## `PUT /api/Cart`

**Save cart to Omnium.**

Operation ID: `CartSaveCart`

**Required role:** one of `ApiOwner`, `Admin`, `CartAdmin`.

**Request body:** [`OmniumCart`](../../schemas/OmniumCart.md) — Cart to put

**Responses:**

- 200: [`OmniumCart`](../../schemas/OmniumCart.md) — Cart added and returned
- 400: string — Cart is invalid
- 409: string — The cart has been checked out in the last 10 minutes

---

## `PUT /api/Cart/{cartId}/RemoveCustomerFromCart`

**Removes a customer from cart. This will remove all customer related info like id, phone, e-mail and address. Prices will also be recalculated**

Operation ID: `CartRemoveCustomerFromCart`

**Required role:** one of `ApiOwner`, `Admin`, `CartAdmin`.

| Param | In | Type | Required | Description |
|-------|----|------|----------|-------------|
| `cartId` | path | string | Yes | ID of existing cart (Required) |

**Responses:**

- 200: [`OmniumCart`](../../schemas/OmniumCart.md) — Customer is removed from cart, and updated cart is returned
- 400: string — Bad Request
- 404: string — Cart does not exist

---

## `PUT /api/Cart/{cartId}/Contexts`

**Replaces the cart's customer contexts and its kickback receiver, stored as links on orderForm.relatedEntities. A customer context is a customer the cart is also priced for: the customer-specific prices and promotions of the context customers apply to the cart in addition to the cart customer's own, and the lowest customer-specific price wins. The kickback receiver is the business customer the sale is attributed to for kickback. Send the full list: links of type "CustomerContext" (the type may be omitted; entity "BusinessCustomer" or "PrivateCustomer", id = customer ID) and at most one link of type "KickbackReceiver" whose id is one of the business customer contexts. Reference, groups, created and isKickbackExcluded are set by Omnium. When the tenant flags relation types as kickback receiver, only a context the cart customer is related to through a flagged type can be the receiver; the other contexts come back with isKickbackExcluded true and only give prices. When the tenant allows one context per cart (cartSettings.isCartLimitedToOneCustomerContext), send one context at most. Adding a customer with several relations then leaves the cart without a context, priced at the customer's own prices, until one is set here: the customer's relations (customerRelations on the customer) are the ones to choose from. Without a receiver link Omnium picks the receiver: a receiver chosen earlier while its club is still a context, otherwise the club the lines are attributed to (a club's promotion that discounted a line, else the club's price row that priced it; the largest attributed total wins), otherwise the first club that a relation of the cart customer names through a relation type flagged as kickback receiver in the tenant settings, otherwise the first business customer context that can be the receiver. A receiver Omnium picked is resolved again whenever the cart is calculated; a sent one stays. An empty list removes every context and the receiver. Other link types on the order form are untouched. Adding a customer to the cart resets the contexts, so set them after the customer.**

Operation ID: `CartSetCartContexts`

**Required role:** one of `ApiOwner`, `Admin`, `CartAdmin`.

| Param | In | Type | Required | Description |
|-------|----|------|----------|-------------|
| `cartId` | path | string | Yes | ID of existing cart. (Required) |
| `customerSpecificPrices` | query | boolean | No | If true (default), the lines are repriced for the cart customer and the contexts. If false, only totals and promotions are recalculated. |

**Request body:** List<[`OmniumRelatedEntity`](../../schemas/OmniumRelatedEntity.md)> — The full list of customer context links and the optional kickback receiver link. (Required, may be empty)

**Responses:**

- 200: [`OmniumCart`](../../schemas/OmniumCart.md) — Contexts are set, and the updated cart is returned
- 400: string — A link has an unknown type or entity, no id, refers to a customer that does not exist, more than 25 contexts were sent (or more than one, in a tenant that allows one context per cart), or the kickback receiver is not one of the business customer contexts that can receive kickback
- 404: string — Cart does not exist

---

## `PATCH /api/Cart/{cartId}/PatchCart`

**Patch cart - update only values in request**

Operation ID: `CartPatchCart`

Only the properties supplied in the body are updated; everything else on the cart is left untouched.
The cart is recalculated after the patch is applied.

Example - update the customer email and add a custom property:

    PATCH /api/carts/{cartId}/PatchCart
    {
        "customerEmail": "ola.nordmann@example.com",
        "properties": [
            { "key": "giftWrap", "value": "true" }
        ]
    }

List properties such as `orderForm.payments`, `orderForm.shipments`, `orderForm.discounts` and
`orderForm.couponCodes` can be merged with add/update/replace semantics - see the corresponding
`*MergeMode` fields for details.

**Required role:** one of `ApiOwner`, `Admin`, `CartAdmin`.

| Param | In | Type | Required | Description |
|-------|----|------|----------|-------------|
| `cartId` | path | string | Yes | ID of existing cart. (Required) |
| `returnUpdatedItem` | query | boolean | No | Set to true to include the updated cart in the response as `updatedItem`, avoiding a follow-up GET |

**Request body:** [`OmniumOrderPatch`](../../schemas/OmniumOrderPatch.md) — Cart patches. Properties with value will be updated

**Responses:**

- 200: [`OmniumCartPatchUpdateResult`](../../schemas/OmniumCartPatchUpdateResult.md) — Cart updated successfully
- 400: string — Cart patch is invalid
- 409: string — The cart has been checked out in the last 10 minutes, so the patch is not saved

---

## `POST /api/Cart/{cartId}/DeactivateCart`

**Deactivate cart**

Operation ID: `CartDeactivateCart`

**Required role:** one of `ApiOwner`, `Admin`, `CartAdmin`.

| Param | In | Type | Required | Description |
|-------|----|------|----------|-------------|
| `cartId` | path | string | Yes |  |

**Responses:**

- 200: [`OmniumCart`](../../schemas/OmniumCart.md) — Cart deactivated and updated cart is returned
- 400: string — Bad Request
- 404: string — Not Found

---

## `POST /api/Cart/ExportCarts`

**Export carts to a connector**

Operation ID: `CartExportCarts`

Sample request for exporting carts to a connector:

    POST /api/Cart/ExportCarts
    {
       "connectorId": "19527b9b-6ebf-4d34-8e32-28ff618ff168",
       "cartIds": ["CART-001", "CART-002"]
    }

    POST /api/Cart/ExportCarts
    {
       "connectorName": "sitoo",
       "cartIds": ["CART-001"]
    }

If both connectorId and connectorName are provided, connectorId takes priority as it is more specific.

**Required role:** one of `ApiOwner`, `Admin`, `CartAdmin`.

**Request body:** [`OmniumCartExportRequest`](../../schemas/OmniumCartExportRequest.md) — The export request containing connector ID or name and list of cart IDs to export

**Responses:**

- 200: List<[`OmniumExportResult`](../../schemas/OmniumExportResult.md)> — Carts exported successfully
- 400: string — Invalid request
