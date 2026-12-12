# OmniumSmsClientSettings

The settings of an SMS provider.

**Fields:**

- `type`: string, nullable — The SMS gateway that Omnium sends SMS messages through.
- `userName`: string, nullable — The account name from the provider. For Twilio, the account SID.
- `password`: string, nullable — The password or API key from the provider. For Twilio, the auth token.
- `url`: string, nullable — The API address of the provider.
- `senderPhoneNumber`: string, nullable — The number or name that SMS messages from this provider are sent from. Empty means the default SMS sender of the tenant.
- `availableOnStores`: List<string>, nullable — The IDs of the stores that send SMS messages through this provider. A provider for the store comes before a provider for the market or the market group.
- `availableOnMarkets`: List<string>, nullable — The IDs of the markets that send SMS messages through this provider when no provider is set for the store.
- `availableOnMarketGroups`: List<string>, nullable — The IDs of the market groups that send SMS messages through this provider when no provider is set for the store or the market. A provider without stores, markets and market groups is the default provider.
- `properties`: List<[`OmniumPropertyItem`](OmniumPropertyItem.md)>, nullable — Provider specific settings as keys and values. The Salesforce provider reads `account_Id` and `definitionKey` here.
- `linkMobility`: [`OmniumLinkMobilitySmsSettings`](OmniumLinkMobilitySmsSettings.md)
