# API Security

Source: https://docs.omnium.no/docs/Security/api-security

> How API users, roles, store and market access, tokens and webhook authentication work in Omnium.

## Overview

This page describes how access to the Omnium API works. For the token endpoint and code examples, see the [API Developer Guide](../GettingStartedWithAPI/api-developer-guide.md).

* * *

## API Users

Create API users under **Configuration → Authorization → API Users**. Each API user has a `ClientId` and a `ClientSecret`. Omnium shows the `ClientSecret` only once, when you create the API user.

Use one API user for each integration, with a name that identifies the integration. Each API user has its own roles and its own [rate limits](../Environments/rate-limits.md), and you can deactivate it without an effect on other integrations.

An API user belongs to one tenant in one environment. An API user from the test environment does not exist in production.

### Replace Credentials

You cannot change the client secret of an API user. To replace it, or if you lost it:

1.  Create a new API user with the same roles.
2.  Move the integration to the new API user.
3.  Deactivate or delete the old API user.

### Deactivate an API User

Deactivate an API user under **Configuration → Authorization → API Users**. Omnium then rejects its tokens, also those that have not expired.

### Expiration Date

An API user can have an expiration date. Set it when you create the API user, or later on the API user page. After that time, Omnium gives the API user no new token and rejects its requests. An API user without a date does not expire.

### Allowed IP Addresses

You can limit an API user to a list of IP addresses. Add them under **Allowed IP addresses** on the API user page. An entry is one address, such as `203.0.113.10`, or a range in CIDR notation, such as `203.0.113.0/24`. Omnium then rejects token requests and API calls from all other addresses. An empty list gives no limit.

* * *

## Roles

Give an API user only the roles that the integration needs:

| Integration type | Typical roles |
| --- | --- |
| E-commerce frontend (headless) | `CartAdmin` + `ProductRead` + `CustomerAdmin` |
| ERP order sync | `OrderRead` + `InventoryAdmin` |
| Product information management | `ProductAdmin` |
| Reporting / analytics | `OrderRead` + `ProductRead` + `CustomerRead` |

`ApiOwner` gives access to all endpoints. An Admin role, such as `OrderAdmin`, includes the Read role for the same area. See the [full list of roles](../GettingStartedWithAPI/api-developer-guide.md#resource-specific-roles).

### Store and Market Scoping

Assign stores (such as `store-oslo-downtown`) and markets (such as `market-nor`) to an API user that works with only some of them. Assign `AllStores` and `AllMarkets` to an API user that works with all of them.

#### What store and market scoping covers

Stores and markets apply to orders, projects and stores. For all other data, such as products, prices, inventory, customers and carts, the role gives access.

The `marketIds` of a product tell where the product is sold. To get the products of one market, filter on `marketIds` in the [product search](../Product.md).

* * *

## Tokens

A token is valid for **10 days**. Reuse it until it is close to expiry, and then request a new one. The `exp` claim in the token and `expiresIn` in the JSON response tell when it expires.

* * *

## Security Errors

| Status code | Meaning | What to do |
| --- | --- | --- |
| `401 Unauthorized` | The token is missing or expired, or the API user is deactivated or expired | Request a new token and try again once. If that also fails, check that the API user is active and not expired. |
| `403 Forbidden` | The API user does not have the role for this endpoint, or the call comes from an IP address that is not in its list of allowed addresses | Find the role in the Swagger documentation and add it to the API user. Check the allowed IP addresses of the API user. |
| `429 Too Many Requests` | The rate limit is exceeded | Wait and try again. See [Rate Limits](../Environments/rate-limits.md). |

* * *

## Securing Your Webhook Endpoints

Omnium can send a header with each webhook, so that your endpoint can verify the sender. You set it where you set up the webhook:

*   **Event subscriptions** — a request header on each subscription, under **Configuration → Settings → Event subscriptions**. See [Events](../Integrations/events.md).
*   **Connectors** — a bearer token, basic authentication or custom headers on each connector, under **Configuration → Settings → Integrations → Connectors**. See the [Connectors guide](../Integrations/connectors.md).

Omnium can send the same event more than once, for example when your endpoint does not return a success status. Make sure that your endpoint can handle this. If the processing takes a long time, return `200 OK` first.
