# Products | Rentals

Source: https://api.omnium.no/documentation

> Product Rentals.

Generated from the Omnium OpenAPI spec by `scripts/sync-api.ts` — do not edit by hand.
Common conventions and standard error responses (429, 500) are in `api/_INDEX.md`.

---

## `GET /api/Rentals/GetRentalProducts`

**Get rental products in a certain store**

Operation ID: `RentalsGetRentalProducts`

**Required role:** one of `ApiOwner`, `Admin`, `ProductAdmin`, `ProductRead`.

| Param | In | Type | Required | Description |
|-------|----|------|----------|-------------|
| `storeId` | query | string | No |  |

**Responses:**

- 200: List<[`OmniumProduct`](../../schemas/OmniumProduct.md)> — Rental products found and returned

---

## `GET /api/Rentals/GetRentalSourceProducts`

**Get rental source products in a certain store. The skuId of a source product is the id its rental products were created from, which for rental products created from a product id is the product id.**

Operation ID: `RentalsGetRentalSourceProducts`

**Required role:** one of `ApiOwner`, `Admin`, `ProductAdmin`, `ProductRead`.

| Param | In | Type | Required | Description |
|-------|----|------|----------|-------------|
| `storeId` | query | string | No |  |

**Responses:**

- 200: List<[`OmniumProduct`](../../schemas/OmniumProduct.md)> — Rental products found and returned

---

## `POST /api/Rentals/GetAvailability`

**Get availability for the given source product(s) or rental product(s) in a given timespan. If fields are left blank, they will match all rental products.**

Operation ID: `RentalsGetAvailability`

When the tenant keeps rental units reserved after a return (returnBufferMinutes above 0), each booking is
reserved until reservedUntil, and only bookings that conflict with a rental from 'from' to 'to' are returned:
a rental may start when a reservation ends, and must end returnBufferMinutes before the next booking starts.

**Required role:** one of `ApiOwner`, `Admin`, `ProductAdmin`, `ProductRead`.

**Request body:** [`OmniumRentalAvailabilityRequest`](../../schemas/OmniumRentalAvailabilityRequest.md)

**Responses:**

- 200: [`OmniumRentalAvailabilityResult`](../../schemas/OmniumRentalAvailabilityResult.md) — Availability and bookings successfully found and returned

---

## `POST /api/Rentals/CreateRentalProducts`

**Create rental products of a given source product**

Operation ID: `RentalsCreateRentalProducts`

**Required role:** one of `ApiOwner`, `Admin`, `ProductAdmin`, `ProductRead`.

**Request body:** [`OmniumRentalProductCreateRequest`](../../schemas/OmniumRentalProductCreateRequest.md)

**Responses:**

- 200: [`OmniumRentalProductCreateResult`](../../schemas/OmniumRentalProductCreateResult.md) — Rental products successfully created
- 400: [`OmniumRentalProductCreateResult`](../../schemas/OmniumRentalProductCreateResult.md) — SourceProductId is missing, or Count is not greater than 0
- 403: [`OmniumRentalProductCreateResult`](../../schemas/OmniumRentalProductCreateResult.md) — No access to the store
- 404: [`OmniumRentalProductCreateResult`](../../schemas/OmniumRentalProductCreateResult.md) — The source product was not found
- 422: [`OmniumRentalProductCreateResult`](../../schemas/OmniumRentalProductCreateResult.md) — The source product id is not the SKU id of a product or variant

---

## `POST /api/Rentals/GetRentalProductsBySource`

**Get rental products by the id of the source product**

Operation ID: `RentalsGetRentalProductsBySource`

**Required role:** one of `ApiOwner`, `Admin`, `ProductAdmin`, `ProductRead`.

**Request body:** [`OmniumGetRentalProductsBySourceRequest`](../../schemas/OmniumGetRentalProductsBySourceRequest.md)

**Responses:**

- 200: List<[`OmniumProductListItemViewModel`](../../schemas/OmniumProductListItemViewModel.md)> — Rental products found and returned

---

## `DELETE /api/Rentals/DeleteRentalProducts`

**Delete the given rental product(s). Optionally reclaim the inventory to a given warehouse**

Operation ID: `RentalsDeleteRentalProducts`

**Required role:** one of `ApiOwner`, `Admin`, `ProductAdmin`, `ProductRead`.

**Request body:** [`OmniumDeleteRentalProductsRequest`](../../schemas/OmniumDeleteRentalProductsRequest.md)

**Responses:**

- 200: integer (int64) — Rental products successfully deleted

---

## `POST /api/Rentals/AddRentalProductToCart`

**Add a rental product and its deposit as line items in cart. A rental product without a deposit price is added without a deposit.**

Operation ID: `RentalsAddRentalProductToCart`

**Required role:** one of `ApiOwner`, `Admin`, `ProductAdmin`, `ProductRead`.

**Request body:** [`OmniumAddRentalProductToCartRequest`](../../schemas/OmniumAddRentalProductToCartRequest.md)

**Responses:**

- 200: [`OmniumCart`](../../schemas/OmniumCart.md) — Rental product, and deposit if requested and the product has one, successfully added to cart
- 400: string — Bad Request
- 404: string — Not Found
- 409: string — The tenant keeps rental units reserved after a return, and the unit is reserved in the period or already in the cart for an overlapping period
- 422: string — Client Error

---

## `POST /api/Rentals/AddRentalDepositToCart`

**Add a deposit for a rental product as a line item in cart**

Operation ID: `RentalsAddRentalDepositToCart`

**Required role:** one of `ApiOwner`, `Admin`, `ProductAdmin`, `ProductRead`.

| Param | In | Type | Required | Description |
|-------|----|------|----------|-------------|
| `cartId` | query | string | No | Id of the cart to add the deposit line item to |
| `rentalProductSkuId` | query | string | No | The SKU ID of the rental product to add the deposit for |

**Responses:**

- 200: [`OmniumCart`](../../schemas/OmniumCart.md) — Rental deposit successfully added to cart
- 404: string — Not Found

---

## `POST /api/Rentals/UpdateRentalProductDailyRate`

**Update the daily rate price of a rental product**

Operation ID: `RentalsUpdateRentalProductDailyRate`

**Required role:** one of `ApiOwner`, `Admin`, `ProductAdmin`, `ProductRead`.

**Request body:** [`OmniumUpdateRentalProductPriceRequest`](../../schemas/OmniumUpdateRentalProductPriceRequest.md)

**Responses:**

- 200: [`OmniumProduct`](../../schemas/OmniumProduct.md) — Daily rate price successfully updated
- 404: string — Not Found
- 422: string — Client Error

---

## `POST /api/Rentals/UpdateRentalProductDeposit`

**Update the deposit price of a rental product, or add one when the rental product has no deposit price**

Operation ID: `RentalsUpdateRentalProductDeposit`

**Required role:** one of `ApiOwner`, `Admin`, `ProductAdmin`, `ProductRead`.

**Request body:** [`OmniumUpdateRentalProductPriceRequest`](../../schemas/OmniumUpdateRentalProductPriceRequest.md)

**Responses:**

- 200: [`OmniumProduct`](../../schemas/OmniumProduct.md) — Deposit price successfully updated or added
- 404: string — Not Found
