# OmniumExchangeSettings

Settings for exchanges, where items on an order are exchanged for other items in a new exchange order.

**Fields:**

- `defaultExchangeOrderType`: string, nullable — If set, exchange orders get this type. If not set, the type is inherited from the exchanged order.
- `defaultExchangeOrderStatus`: string, nullable — Status the exchange order is set to after the payment has been transferred from the original order.
- `exchangeTypes`: List<[`OmniumTranslationKeys`](OmniumTranslationKeys.md)>, nullable — Selectable reasons for exchanging a line, shown per line in the exchange modal.
- `requireExchangeType`: boolean — Each line that comes back must have an exchange type from `ExchangeTypes` before the exchange can be created.
- `allowPriceEdit`: boolean — Lets the user override the price of the items the customer receives. When disabled, the price always comes from the product's price in the order's market. On by default, matching the replacement order flow.
- `createReturnByDefault`: boolean — Pre-ticks the option that registers a return for the items coming back, so the goods are put back into stock and exported to the ERP.
- `isExchangeOrderUnexchangeable`: boolean — Blocks creating an exchange order from an order that is itself an exchange order.
