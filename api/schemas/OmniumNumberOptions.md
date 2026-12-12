# OmniumNumberOptions

A number series for orders, customers, products and other documents.

**Fields:**

- `numberType`: string, nullable — Number type (SupplierNumberOptions, DeliveryNumberOptions, etc)
- `key`: string, nullable — Unique key for incrementing value (OrderNumber, CustomerNumber, etc)
- `startSequence`: integer (int64) — Start sequence integer. Staring point for new number series
- `prefix`: string, nullable — Number prefix ("C-" would result in numbers like "C-1", "C-2", etc)
- `service`: string, nullable — Number service ("SequentialNumberService", "SequentialMarketNumberService", "GuidNumberService", etc)
- `translateKey`: string, nullable — Number option name translation key
- `validationRegex`: string, nullable — Optional regex for validating ID
- `isReadOnly`: boolean — If true, number is not editable in GUI
- `isAutoCreateDisabled`: boolean — If true, numbers will not be automatically assigned from GUI (letting user add number manually)
- `marketGroupId`: string, nullable — If set, use number options based on market group ID. Number options specified directly beneath markets is higher prioritized than MarketGroupId.
- `keyPostfix`: string, nullable — Postfix for key (will create unique counters by key. Number options with the same postfix will use the same counter)
- `suffix`: string, nullable — Number suffix ("-S" would result in numbers like "1-S", "2-S", and so on)
- `incrementInterval`: integer (int32), nullable — If set, the interval between increments will be this value. Default is 1.
