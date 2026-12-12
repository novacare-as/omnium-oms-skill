# OmniumExternalIdLinkSetting

A link button shown next to an external id on the order and on the customer cards.

**Fields:**

- `externalIdKey`: string, nullable — The external id key to match, compared exactly against OmniumExternalId.ProviderName (e.g. "SitooOriginalOrderId-SWE").
- `urlTemplate`: string, nullable — The link target. Use the {externalIdValue} placeholder where the external id's value should be inserted (e.g. "https://example.com/orders?id={externalIdValue}").
- `isInternal`: boolean — When true the target is an internal Omnium route; otherwise it is an external URL.
- `openInNewTab`: boolean — When true the link opens in a new browser tab.
- `label`: string, nullable — Optional tooltip / accessible label for the link button.
