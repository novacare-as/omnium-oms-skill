# Authentication - UI

Source: https://docs.omnium.no/docs/Security/authentication-roles

> Overview of authentication and authorization options in the Omnium UI and how roles are managed across identity providers.

## Overview

Omnium supports these identity providers:

*   **Azure AD B2C** _(default)_
*   **Entra ID**
*   **Auth0**

Roles are managed in Omnium for all of them. You can also manage users and roles with [SCIM](scim.md) or the API.

* * *

## Azure AD B2C (Default)

Azure AD B2C is the default authentication provider and login for Omnium. It handles user authentication and password management. There are no custom role mappings for this option.

* * *

## Entra ID

Omnium supports **Single Sign-On (SSO)** with Entra ID through **OpenID Connect (OIDC)**.

### Setup

To set up SSO with Entra ID, the following information is required from your organization:

| Parameter | Description |
| --- | --- |
| **TenantId** | Your Entra ID tenant ID |
| **ClientId** | The Application (client) ID of the app registration |
| **ClientSecret** | A client secret generated for the app registration |

**Your organization is responsible for:**

*   Creating the App Registration in Entra ID
*   Generating the Client Secret
*   Configuring the Redirect URI in the App Registration
*   Providing the above values to Omnium, or entering them on the [SSO page](authentication-roles.md#sso-page)

### App Registration Configuration

#### Name

Use a descriptive name for the app registration, for example **Omnium** or **Omnium Production**. If you have separate environments (test and production), use distinct names such as **Omnium Test** and **Omnium Production**.

#### Supported Account Types

Select **"Accounts in this organizational directory only"** (Single tenant).

#### Redirect URIs

When adding Redirect URIs, select **Web** as the platform and add **both** of the following:

```
https://your-brand.oms.omnium.no/signin-oidc
https://your-brand.oms.omnium.no/Session/SignedOut
```

Replace `your-brand` with your Omnium subdomain.

*   `/signin-oidc` — used after successful sign-in
*   `/Session/SignedOut` — used after sign-out so Entra ID can clear the session and redirect the user back to Omnium

If you have separate environments, add the corresponding URIs for each. Omnium recommends the following hostname formats per environment:

| Environment | Hostname format |
| --- | --- |
| Production | `your-brand.oms.omnium.no` |
| Test | `your-brand.test.omnium.no` |
| Dev | `your-brand.dev.omnium.no` |

Each environment should have its own App Registration, or you can add all redirect URIs to a single registration if you prefer a shared setup.

Production can use a custom domain instead. Create a ticket with [Omnium Support](https://help.omnium.no/hc/en-us/requests/new) to set this up.

#### Client Secret

When generating the client secret, note that **secrets have an expiration date** (maximum 24 months in Entra ID). Make sure to track the expiration and renew the secret before it expires. When a secret expires, users will no longer be able to sign in until a new secret is generated and provided to Omnium.

#### SSO Page

In the dev and test environments, administrators can set up SSO and update the secret under **Configuration → Advanced → SSO**. In production, Omnium sets it up. If you already have SSO and want to use this page, contact [Omnium Support](https://help.omnium.no/hc/en-us/requests/new).

#### Branding & Properties (optional)

In the App Registration under **Branding & properties**, you can configure:

| Field | Value |
| --- | --- |
| **Logo** | Upload the Omnium logo (see below) |
| **Homepage URL** | `https://your-brand.oms.omnium.no` |

The logo and name are shown to users in the Entra ID MyApps portal and on consent screens.

**Logo requirements:** 215x215 pixels, PNG format, solid background, max 100 KB.

You can use one of the provided Omnium logos below. If you manage multiple environments, using different logos can help users visually distinguish between them.

| Light background | Dark background |
| --- | --- |
| ![Omnium logo (light)](https://docs.omnium.no/_next/image?url=%2F_next%2Fstatic%2Fmedia%2Fentra_id_logo.beebb80d.png&w=3840&q=75) | ![Omnium logo (dark)](https://docs.omnium.no/_next/image?url=%2F_next%2Fstatic%2Fmedia%2Fentra_id_logo2.da0c54bd.png&w=3840&q=75) |

Once configured, users from your organization can sign in using their existing Entra ID credentials.

### User and Role Provisioning

For automatic user and role synchronization with Entra ID, use **SCIM 2.0** provisioning.

See [Automatic User Management with SCIM 2.0](scim.md) for setup instructions.

* * *

## Auth0

Omnium supports **Single Sign-On (SSO)** with Auth0 through **OpenID Connect (OIDC)**.

[Create a ticket](https://help.omnium.no/hc/en-us/requests/new) with Omnium Support before you plan to use Auth0. Auth0 sign-in requires changes on Omnium's side.

### Setup

To set up SSO with Auth0, the following information is required from your organization:

| Parameter | Description |
| --- | --- |
| **Domain** | Your Auth0 domain (e.g., `your-tenant.eu.auth0.com`) |
| **ClientId** | The Application client ID |
| **ClientSecret** | The Application client secret |

**Your organization is responsible for:**

*   Creating the Application in Auth0
*   Generating the Client Secret
*   Configuring the Callback URL in the Application settings
*   Providing the above values to Omnium

**Callback URL:** In your Auth0 Application settings, add the Callback URL pointing to your Omnium environment:

```
https://your-brand.oms.omnium.no/callback
```

**Allowed Logout URL:** Also add the following to **Allowed Logout URLs** in your Auth0 Application settings:

```
https://your-brand.oms.omnium.no
```

Replace `your-brand` with your Omnium subdomain. See the [hostname formats above](authentication-roles.md#redirect-uris) for per-environment values.

Once configured, users from your organization can sign in using their existing Auth0 credentials.

### User and Role Provisioning

For automatic user and role synchronization with Auth0, use **SCIM 2.0** provisioning.

See [Automatic User Management with SCIM 2.0](scim.md) for setup instructions.

* * *

## User and Role Management via API

You can also manage users and roles with the Omnium API, for example from an IAM or HR system.

**API documentation:** [https://apitest.omnium.no/documentation/index.html#/Users](../../api/endpoints/users.md)

On each user object, roles are represented as a flat list of strings under the `Roles` property. Market and store roles follow naming conventions:

*   **Market roles:** prefixed with `market-`
*   **Store roles:** prefixed with `store-`

Without SCIM, users must be invited or created in Omnium before they can sign in.

For details about roles, see [Roles, access rights, and users](https://help.omnium.no/hc/en-us/articles/22603831968017-Roles-access-rights-and-users).

* * *

## Forced Sign-In Frequency

Omnium can ask users to sign in again before they open specific pages, also when they have an active SSO session. This works with all supported identity providers.

### How It Works

*   Omnium tracks the time since each user's last authentication
*   When accessing areas configured with "Enforce sign-in frequency", users who exceed the configured timeout are required to sign in again
*   The user signs in with the identity provider, and its rules apply, including MFA
*   After the sign-in, the user returns to the same page and the timeout resets

### Configuration

Forced sign-in frequency is configured at two levels:

**1\. Global Settings**

Navigate to **Configuration → Settings → Users & access → Security & authentication**:

| Setting | Default | Description |
| --- | --- | --- |
| Ask users to sign in again | Off | Activates the feature |
| Time since last sign-in (minutes) | 30 | Time since last authentication before re-authentication is required (1-60 minutes) |

**2\. Per-Component Settings**

Once enabled globally, control which components require sign-in frequency. By default, no components require this:

*   Navigate to **Configuration → Authorization → Access Rights**
*   Select a component
*   In the **Settings** tab, toggle **Enforce sign-in frequency**

For recommended pages, see [Ask for a New Sign-In on Sensitive Pages](secure-your-environment.md#ask-for-a-new-sign-in-on-sensitive-pages).

* * *

## Require Single Sign-On

When your organization signs in to Omnium through SSO (Entra ID or Auth0), you can require that users sign in only through your identity provider. Users then cannot sign in with an Omnium password (Azure AD B2C), so your organization's authentication policies, including MFA, always apply.

### How It Works

*   The requirement applies to sign-in in the Omnium UI and in the In-Store App
*   A user who signs in with an Omnium password is refused, and gets a link to your organization's SSO sign-in page
*   A user with an open invite accepts it by signing in through SSO
*   The requirement applies to your users, not to Omnium staff

### Configuration

Navigate to **Configuration → Settings → Users & access → Security & authentication**:

| Setting | Default | Description |
| --- | --- | --- |
| Require single sign-on | Off | Users can sign in only through single sign-on, not with an Omnium password |

Set up SSO for the environment before you turn on this setting. See [Entra ID](authentication-roles.md#entra-id) or [Auth0](authentication-roles.md#auth0).

* * *

## Require Multi-Factor Authentication

You can require that users who sign in with an Omnium password (Azure AD B2C) also use an authenticator app. Single sign-on is not affected, because your identity provider sets the rules there.

### How It Works

*   The requirement applies to sign-in in the Omnium UI and in the In-Store App
*   It applies to each user from the next sign-in
*   A login that cannot use an authenticator app can be exempt. Turn on **Exempt from multifactor authentication** on the user, under **Configuration → Authorization → Users**
*   The setting is not shown when **Require single sign-on** is on, because users then cannot sign in with an Omnium password

### Configuration

Navigate to **Configuration → Settings → Users & access → Security & authentication**:

| Setting | Default | Description |
| --- | --- | --- |
| Require multifactor authentication | Off | Users who sign in with an Omnium password must also use an authenticator app |

Several persons who share one login also share one authenticator setup. Before you turn on the setting, exempt each shared login, or keep its authenticator code in a shared password manager.
