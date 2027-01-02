# Security Overview

Source: https://docs.omnium.no/docs/Security

> How sign-in, access and tenant isolation work in Omnium.

## In this section

*   [Secure Your Omnium Environment](Security/secure-your-environment.md) — What administrators can check and set up
*   [API Security](Security/api-security.md) — API users, roles, tokens and webhook authentication
*   [Authentication — UI](Security/authentication-roles.md) — Set up SSO with Entra ID or Auth0
*   [SCIM 2.0 Provisioning](Security/scim.md) — Synchronize users and roles from your identity provider

* * *

## Sign-In

*   **Users** sign in through an identity provider: Azure AD B2C (default), Entra ID or Auth0. Omnium does not store user passwords.
*   **Integrations** use an API user with a client ID and a client secret, and get a token.

* * *

## How Roles Work

Roles decide what a user or an API user can do.

*   **API users** have roles for each area, such as `OrderRead` and `OrderAdmin`. See the [full role reference](GettingStartedWithAPI/api-developer-guide.md#resource-specific-roles).
*   **UI users** have role groups. A role group gives access to pages and functions, and can contain other roles. See [Roles, access rights, and users](https://help.omnium.no/hc/en-us/articles/22603831968017-Roles-access-rights-and-users).

You can also limit users and API users to stores and markets. See [What store and market scoping covers](Security/api-security.md#what-store-and-market-scoping-covers).

* * *

## Tenant Isolation

The data of each tenant is stored separately from the data of other tenants. An API user belongs to one tenant, and its token gives access only to that tenant.

* * *

## Encryption

Communication with Omnium uses HTTPS. Client secrets are stored encrypted.
