# Settings

Source: https://api.omnium.no/documentation

> Settings

Generated from the Omnium OpenAPI spec by `scripts/sync-api.ts` — do not edit by hand.
Common conventions and standard error responses (429, 500) are in `api/_INDEX.md`.

---

## `GET /api/Settings/ScheduledTasks/Status`

**Returns the status of each scheduled task of the tenant**

Operation ID: `ScheduledTasksStatus`

The list contains each task in the ScheduledTasks tenant settings and each task that runs on its default
schedule. For each task it shows whether it is enabled, when it last ran successfully, and when it runs next.
All times are UTC.

**Required role:** one of `ApiOwner`, `Admin`, `SettingsAdmin`, `SettingsRead`, `TenantSettingsRead`.

**Responses:**

- 200: List<[`OmniumScheduledTaskStatus`](../schemas/OmniumScheduledTaskStatus.md)> — Success

---

## `GET /api/Settings/TenantSettings`

**Returns all settings of the tenant that an API user may read: order types with their statuses and workflow steps, returns, payment types, shipping providers, connectors, scheduled tasks, markets and the other sections the backoffice shows. Omnium infrastructure settings are not included.**

Operation ID: `SettingsTenantSettings`

A secret, such as a password, a token, an API key or a request header, is "•••" when it has a value and is
left out when it has none. A property item is a secret when its valueType is "Secret" or its key contains
apikey, secret, password, token, connectionstring, privatekey, credential, subscriptionkey, webhookkey,
encryptionkey, signingkey, sharedkey, hmac, accesskey, accountkey, pwd or authorization, and does not end with
url, uri, endpoint or name. A secret property item shows only its key, keyGroup and valueType. Credentials in
URLs are masked too.

A property that is left out has no stored value, or is an empty list. A property with false or 0 has that
value stored, or has it as its default.

`capabilities` on a payment type and `implementationRegistrations` on a connector are computed from
the code Omnium runs, not stored. For example, `capabilities.canCreditOnCancel` tells if canceling an
order credits a captured payment of that type.

**Required role:** one of `ApiOwner`, `Admin`, `SettingsAdmin`, `SettingsRead`, `TenantSettingsRead`.

**Responses:**

- 200: [`OmniumTenantSettings`](../schemas/OmniumTenantSettings.md) — Success

---

## `GET /api/Settings/Catalog`

**Returns what a tenant can configure: the workflow steps with the properties each step declares, the scheduled tasks, the payment providers with the operations they support, and the connectors Omnium has for each implementation.**

Operation ID: `SettingsCatalog`

The catalog describes the code Omnium runs, so it is the same for every tenant. Use it to read the tenant
settings: a workflow step, scheduled task, payment provider or connector in the settings refers to an entry here.

**Required role:** one of `ApiOwner`, `Admin`, `SettingsAdmin`, `SettingsRead`, `TenantSettingsRead`.

**Responses:**

- 200: [`OmniumSettingsCatalog`](../schemas/OmniumSettingsCatalog.md) — Success

---

## `GET /api/Settings/OrderSettings`

**Returns order settings**

Operation ID: `SettingsOrderSettings`

**Required role:** one of `ApiOwner`, `Admin`, `SettingsAdmin`, `SettingsRead`.

**Responses:**

- 200: [`OmniumOrderSettings`](../schemas/OmniumOrderSettings.md) — Success

---

## `GET /api/Settings/OrderTypes`

**Returns order type settings**

Operation ID: `SettingsOrderTypes`

**Required role:** one of `ApiOwner`, `Admin`, `SettingsAdmin`, `SettingsRead`.

**Responses:**

- 200: List<[`OmniumOrderType`](../schemas/OmniumOrderType.md)> — Success

---

## `GET /api/Settings/CustomerSettings`

**Returns customer settings**

Operation ID: `SettingsCustomerSettings`

**Required role:** one of `ApiOwner`, `Admin`, `SettingsAdmin`, `SettingsRead`.

**Responses:**

- 200: [`OmniumCustomerSettings`](../schemas/OmniumCustomerSettings.md) — Success
