# OmniumMarketCdnSettings

A CDN endpoint for a set of markets, instead of the tenant-wide `CdnUrl`.

**Fields:**

- `marketIds`: List<string>, nullable — The IDs of the markets that use `CdnUrl` of this entry.
- `cdnUrl`: string, nullable — CDN endpoint URL for these markets (e.g. https://market-cdn.azureedge.net/)
