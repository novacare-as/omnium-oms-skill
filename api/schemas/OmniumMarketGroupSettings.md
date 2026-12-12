# OmniumMarketGroupSettings

A group of markets. A market belongs to a group through its `MarketGroupId`.

**Fields:**

- `groupName`: string, nullable — The display name of the market group.
- `groupId`: string, nullable — The ID of the market group. Markets, and settings that are restricted to market groups, refer to the group by this ID.
- `templateSettings`: [`OmniumTemplateSettings`](OmniumTemplateSettings.md)
- `markets`: List<[`OmniumMarketSettings`](OmniumMarketSettings.md)>, nullable — The markets of the group. Markets link to a group through their own `MarketGroupId`.
- `emailClientSettings`: [`OmniumEmailClientSettings`](OmniumEmailClientSettings.md)
