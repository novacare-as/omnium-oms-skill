# Secure Your Omnium Environment

Source: https://docs.omnium.no/docs/Security/secure-your-environment

> What an administrator can check and set up in Omnium to control who has access.

## Overview

This guide is for administrators. It shows the security settings in Omnium and where to find them. If you build an integration, see [API Security](api-security.md).

* * *

## Check the Security Page

Go to **Configuration → Authorization → Security**.

The page checks your environment and lists what you should act on, with the most important findings first. Each finding has a recommendation. Open the page at least once a month.

Administrators can always open the page. To give another role access, go to **Configuration → Authorization → Access Rights**, select **Security** and give the role read access. The role also needs read access to **Configuration** and **Authorization**.

If **Security** is not in your menu, add it in Access Rights. See [New Items in Access Rights](../configuration/access-rights-new-items.md).

* * *

## Use Single Sign-On

With single sign-on (SSO), your organization's own sign-in rules apply in Omnium, including multi-factor authentication (MFA).

1.  Set up SSO with [Entra ID](authentication-roles.md#entra-id) or [Auth0](authentication-roles.md#auth0).
2.  Turn on [Require single sign-on](authentication-roles.md#require-single-sign-on).
3.  Test the sign-in.

Before you require single sign-on, make sure that all users have an account in your identity provider. Users without an account lose access.

* * *

## Require Multi-Factor Authentication

If users sign in with an Omnium password, require MFA. Users must then also use an authenticator app.

Go to **Configuration → Settings → Users & access → Security & authentication** and turn on **Require multifactor authentication**. For details, see [Require Multi-Factor Authentication](authentication-roles.md#require-multi-factor-authentication).

* * *

## Ask for a New Sign-In on Sensitive Pages

Omnium can ask users to sign in again before they open a sensitive page.

1.  Go to **Configuration → Settings → Users & access → Security & authentication** and turn on **Ask users to sign in again**. Set how many minutes a sign-in is valid.
2.  Go to **Configuration → Authorization → Access Rights**. Select a page, open the **Settings** tab and turn on **Enforce sign-in frequency**. Repeat this for each page.

Start with these pages under **Configuration**:

*   **Authorization → Users**, **Roles**, **Access Rights**, **Invites** and **API Users**
*   **Settings**
*   **Export**

For details, see [Forced Sign-In Frequency](authentication-roles.md#forced-sign-in-frequency).

* * *

## Review Access

Go to **Configuration → Authorization**.

*   **Users and roles.** Limit each role to the pages it needs, and each user to the stores and markets they work with. Administrators can change settings and give access to others.
*   **Invites.** Delete invites that are no longer needed.
*   **API users.** Use one API user for each integration, with only the roles it needs. Where you can, set an expiration date and limit the API user to your IP addresses. See [API Security](api-security.md).

Event subscriptions send data out of Omnium. Review them under **Configuration → Settings → Event subscriptions**.

If you use the In-Store App, ask [Omnium Support](https://help.omnium.no/hc/en-us/requests/new) to remove devices that are not in use.

* * *

## When a Person Leaves

1.  Block the account in your identity provider, if you use SSO.
2.  Make sure that the user is deleted under **Configuration → Authorization → Users**, also if you use [SCIM](scim.md).
3.  If the person used the In-Store App, set the employee to **Inactive** under **Configuration → Authorization → Employees**.
4.  Replace the API credentials that the person had. See [Replace Credentials](api-security.md#replace-credentials).

* * *

## If You Suspect Misuse

### A User

1.  If you use SSO, block the account in your identity provider.
2.  Contact [Omnium Support](https://help.omnium.no/hc/en-us/requests/new) immediately. Give the name of the user, the time and what you saw. Do this before you delete the user or change its roles.
3.  Look for new users, invites, API users, roles and event subscriptions that you do not recognize.

### An API User

1.  Deactivate the API user under **Configuration → Authorization → API Users**. Its tokens stop working, and so does the integration.
2.  Contact [Omnium Support](https://help.omnium.no/hc/en-us/requests/new).
3.  Create a new API user for the integration.
