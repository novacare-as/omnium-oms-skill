# OmniumTimeZoneOverride

A time zone for some stores, markets or market groups, instead of the tenant time zone. For a store, Omnium
first looks for an override that lists the store, then one that lists a market of the store, then one that
lists a market group of those markets.

**Fields:**

- `timeZone`: string, nullable — The time zone ID, for example Europe/Oslo. Omnium skips an override with an ID that it does not know.
- `availableOnStores`: List<string>, nullable — The IDs of the stores that use this time zone.
- `availableOnMarkets`: List<string>, nullable — The IDs of the markets whose stores use this time zone.
- `availableOnMarketGroups`: List<string>, nullable — The IDs of the market groups whose stores use this time zone.
