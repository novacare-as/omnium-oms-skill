# Carts | Line Items

Source: https://api.omnium.no/documentation

> Contains endpoints for updating cart orderLines. Carts are orders that are not yet confirmed by customer. Inherits order model, but has additional properties.

Generated from the Omnium OpenAPI spec by `scripts/sync-api.ts` — do not edit by hand.
Common conventions and standard error responses (429, 500) are in `api/_INDEX.md`.

---

## `POST /api/Cart/{cartId}/OrderLines/SetQuantity/Sku/{skuId}/{quantity}`

**Update quantity on cart order line by skuId / code**

Operation ID: `CartUpdateCartQuantityBySku`

This endpoint automatically detects bundle products and updates both the bundle and its components when appropriate.
For bundle products, the quantity of all component items will be recalculated based on their defined ratios.
For non-bundle products, only the individual line item quantity is updated.

**Required role:** one of `ApiOwner`, `Admin`, `CartAdmin`.

| Param | In | Type | Required | Description |
|-------|----|------|----------|-------------|
| `cartId` | path | string | Yes | ID of existing cart. (Required) |
| `skuId` | path | string | Yes | Product SKU id. (Required) |
| `quantity` | path | number (decimal) | Yes | Quantity to set. Defaults to 0 if less than 0. (Required) |
| `stopOnValidationError` | query | boolean | No | If true, the validators configured for the cart's order type and market run against the cart with the new quantity before it is saved, and nothing is saved when a validator reports an error. These include validators that check that a cart is ready for checkout, such as payments. The response is then 422 with the validation errors and the cart as it is stored. Validation warnings do not stop the change. |
| `allowNoPriceItems` | query | boolean | No | Allow a product without a price (the line gets price = 0), such as a line added with allowNoPriceItems. If false, a product without a price is rejected with 404. |

**Responses:**

- 200: [`OmniumCart`](../../schemas/OmniumCart.md) — Quantity updated and cart is returned
- 400: string — Bad Request
- 404: string — Cart not found, or the product does not have a price and allowNoPriceItems is false. Nothing is saved
- 422: [`OmniumCartOmniumValidationResult`](../../schemas/OmniumCartOmniumValidationResult.md) — stopOnValidationError is true and a validator reported an error. Nothing is saved

---

## `POST /api/Cart/{cartId}/OrderLines/SetQuantity/OrderLineId/{orderLineId}/{quantity}`

**Update quantity on cart order line by order line ID**

Operation ID: `CartUpdateCartQuantityByOrderLineId`

This endpoint automatically detects bundle products and updates both the bundle and its components when appropriate.
For bundle products, the quantity of all component items will be recalculated based on their defined ratios.
For non-bundle products, only the individual line item quantity is updated.

**Required role:** one of `ApiOwner`, `Admin`, `CartAdmin`.

| Param | In | Type | Required | Description |
|-------|----|------|----------|-------------|
| `cartId` | path | string | Yes | ID of existing cart. (Required) |
| `orderLineId` | path | string | Yes | Order line ID. (Required) |
| `quantity` | path | number (decimal) | Yes | Quantity to set. Defaults to 0 if less than 0. (Required) |
| `keepPrice` | query | boolean | No | If false, the price will be updated to the current product price. If true, the current price will be kept, and is only recalculated with new quantity. Note: For bundle products, this parameter is ignored as bundle pricing follows specific business rules. |
| `stopOnValidationError` | query | boolean | No | If true, the validators configured for the cart's order type and market run against the cart with the new quantity before it is saved, and nothing is saved when a validator reports an error. These include validators that check that a cart is ready for checkout, such as payments. The response is then 422 with the validation errors and the cart as it is stored. Validation warnings do not stop the change. |
| `allowNoPriceItems` | query | boolean | No | If true and keepPrice is false, a product without a price keeps the current price of the line, such as the price 0 of a line added with allowNoPriceItems, and only the quantity changes. If false, a product without a price is rejected with 404. |

**Responses:**

- 200: [`OmniumCart`](../../schemas/OmniumCart.md) — Quantity updated and cart is returned
- 400: string — Bad Request
- 404: string — Cart or order line was not found, or the product does not have a price, keepPrice is false and allowNoPriceItems is false
- 422: [`OmniumCartOmniumValidationResult`](../../schemas/OmniumCartOmniumValidationResult.md) — stopOnValidationError is true and a validator reported an error. Nothing is saved

---

## `POST /api/Cart/{cartId}/OrderLines/SetSelectedUnitQuantity/Sku/{skuId}/{selectedUnit}/{selectedUnitQuantity}`

**Update selected unit quantity on cart order line by skuId / code**

Operation ID: `CartUpdateCartSelectedUnitQuantityBySku`

**Required role:** one of `ApiOwner`, `Admin`, `CartAdmin`.

| Param | In | Type | Required | Description |
|-------|----|------|----------|-------------|
| `cartId` | path | string | Yes | ID of existing cart. (Required) |
| `skuId` | path | string | Yes | Product SKU id. (Required) |
| `selectedUnit` | path | string | Yes | Selected unit of measure (Required) |
| `selectedUnitQuantity` | path | number (decimal) | Yes | Quantity to set. Defaults to 0 if less than 0. (Required) |
| `selectedUnitConversionFactor` | query | number (decimal) | No | Conversion factor between selected unit of measure and default UOM (Default is 1:1) |
| `allowNoPriceItems` | query | boolean | No | Allow adding the product without a price (it gets price = 0) when the SKU is not in the cart. If false, a product without a price is rejected with 404. |

**Responses:**

- 200: [`OmniumCart`](../../schemas/OmniumCart.md) — Unit quantity updated and cart is returned
- 400: string — Bad Request
- 404: string — Not Found

---

## `POST /api/Cart/{cartId}/OrderLines/SetSelectedUnitQuantity/OrderLineId/{orderLineId}/{selectedUnit}/{selectedUnitQuantity}`

**Update selected unit quantity on cart order line by order line ID**

Operation ID: `CartUpdateCartSelectedUnitQuantityByOrderLineId`

**Required role:** one of `ApiOwner`, `Admin`, `CartAdmin`.

| Param | In | Type | Required | Description |
|-------|----|------|----------|-------------|
| `cartId` | path | string | Yes | ID of existing cart. (Required) |
| `orderLineId` | path | string | Yes | Order line ID. (Required) |
| `selectedUnit` | path | string | Yes | Selected unit of measure (Required) |
| `selectedUnitQuantity` | path | number (decimal) | Yes | Quantity to set. Defaults to 0 if less than 0. (Required) |
| `selectedUnitConversionFactor` | query | number (decimal) | No | Conversion factor between selected unit of measure and default UOM (Default is 1:1) |
| `keepPrice` | query | boolean | No | If false, the price will be updated to the current product price. If true, the current price will be kept, and is only recalculated with new quantity. |

**Responses:**

- 200: [`OmniumCart`](../../schemas/OmniumCart.md) — Unit quantity updated and cart is returned
- 400: string — Bad Request
- 404: string — Cart or order line was not found

---

## `DELETE /api/Cart/{cartId}/OrderLines/{lineItemId}`

**Delete item from cart**

Operation ID: `CartDeleteLineItem`

**Required role:** one of `ApiOwner`, `Admin`, `CartAdmin`.

| Param | In | Type | Required | Description |
|-------|----|------|----------|-------------|
| `lineItemId` | path | string | Yes |  |
| `cartId` | path | string | Yes |  |
| `deleteComponents` | query | boolean | No | If the order line you're deleting is a package or bundle, set deleteComponents to true if you want to remove its components from the cart as well |

**Responses:**

- 200: [`OmniumCart`](../../schemas/OmniumCart.md) — Item is deleted and updated cart is returned
- 400: string — Cart ID or order line is invalid
- 404: string — Cart does not exist
