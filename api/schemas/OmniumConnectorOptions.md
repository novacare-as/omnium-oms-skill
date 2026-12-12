# OmniumConnectorOptions

The settings of a connector to an external system.

**Fields:**

- `name`: string, nullable — Connector name
- `type`: string, nullable — Connector type
- `host`: string, nullable — Url to connector endpoint
- `token`: string, nullable — Token (Used if authentication scheme is token)
- `bearerToken`: string, nullable — Bearer token
- `username`: string, nullable — User name (Used if authentication scheme is basic)
- `password`: string, nullable — Password (Used if authentication scheme is basic)
- `isAuthenticatedManually`: boolean — For testing purposes and for custom authentication handled by Omnium
- `clientAppId`: string, nullable — OAuth App Id (Used if authentication scheme is OAuth)
- `clientAppSecret`: string, nullable — OAuth App Secret (Used if authentication scheme is OAuth)
- `tenantUrl`: string, nullable — Tenant URL (Used if authentication scheme is OAuth)
- `oAuthTenant`: string, nullable — OAuth tenant (Used if authentication scheme is OAuth)
- `oAuthResource`: string, nullable — OAuth resource (Used if authentication scheme is OAuth)
- `filePath`: string, nullable — File path
- `timeOut`: string — Http client timeout
- `handlerLifetime`: string, nullable — Http client handler lifetime
- `implementations`: List<string>, nullable — Implementation interfaces
- `properties`: List<[`OmniumPropertyItem`](OmniumPropertyItem.md)>, nullable — Custom properties
- `customHeaders`: List<[`OmniumPropertyItem`](OmniumPropertyItem.md)>, nullable — Custom headers for HttpClient
- `isDebugMode`: boolean — Debug mode: the requests the connector sends and the answers it gets are logged, with their headers and bodies. It has effect only in the environments Local, Development and Test, never in production.
- `disableStandardErrorPolicy`: boolean — Disable Omnium's standard error policy for connectors - Retry policies for: HTTP 5XX status codes (server errors), HTTP 408 status code (request timeout) and network failures. 3 attempts with delay settings of 1s, 5s, 10s.
- `enabledForMarkets`: List<string>, nullable — Markets the connector is availabel for. If null, connector is available on all markets.
- `disabledForMarkets`: List<string>, nullable — Markets the connector is disabled for. Overrides EnabledForMarkets.
- `enabledForMarketGroups`: List<string>, nullable — Market groups the connector is available for. If null, connector is available on all market groups.
- `disabledForMarketGroups`: List<string>, nullable — Market groups the connector is disabled for. Overrides EnabledForMarketGroups.
- `fieldMapping`: List<[`OmniumFieldMapping`](OmniumFieldMapping.md)>, nullable — Field mapping from Omnium to provider
- `enabledForOrderTypes`: List<string>, nullable — Order types the connector is available for. If null, connector is available for all order types. Evaluated for connectors that operate on an order or cart (e.g. cart validators).
- `disabledForOrderTypes`: List<string>, nullable — Order types the connector is disabled for. Overrides EnabledForOrderTypes.
- `connectorId`: string, nullable — Connector Id
- `displayName`: string, nullable — Connector name to be displayed in UI - useful when having multiple identical connectors separated by market restrictions
- `implementationRegistrations`: List<[`OmniumConnectorImplementationRegistration`](OmniumConnectorImplementationRegistration.md)>, nullable — Computed by Omnium, not stored: for each item in `Implementations`, whether Omnium has an implementation registered under the connector name. Only the tenant settings endpoint sets it.
