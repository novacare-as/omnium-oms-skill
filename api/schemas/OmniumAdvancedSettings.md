# OmniumAdvancedSettings

Advanced settings of the tenant: event log retention, SCIM provisioning, sign-in frequency, required single sign-on and CDN endpoints.

**Fields:**

- `eventLogPreservationDays`: integer (int32) — Number of days to keep general event log items
- `eventLogOrderPreservationDays`: integer (int32) — Number of days to keep order event log items
- `hashedScimProvisioningToken`: string, nullable — SHA-512 hashed bearer token for SCIM authentication
- `isSignInFrequencyEnabled`: boolean — Enable sign-in frequency controls for sensitive areas
- `signInFrequencyTimeoutMinutes`: integer (int32) — Time in minutes before users must sign in again when accessing sensitive areas (default: 30)
- `isSsoSignInRequired`: boolean — Users must sign in through the tenant's SSO: B2C sign-in is refused while the tenant has an SSO configuration in the environment. Omnium staff are exempt.
- `cdnUrl`: string, nullable — CDN endpoint URL for serving product images and assets (e.g. https://yourcdn.azureedge.net/). When set, all image URLs returned by the API are rewritten to use this CDN endpoint.
- `marketCdnSettings`: List<[`OmniumMarketCdnSettings`](OmniumMarketCdnSettings.md)>, nullable — Per-market CDN endpoint overrides. The first entry whose MarketIds contains the requested market wins; markets without a match fall back to `CdnUrl`.
