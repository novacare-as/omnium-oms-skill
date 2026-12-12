# OmniumShippingProviderSettings

Settings from a shipping provider(Bring, Postnord, Gls, Consignor, Logistra, etc)

**Fields:**

- `name`: string, nullable — Shipping provider name
- `displayName`: string, nullable — Shipping provider display name
- `shippingGateway`: string, nullable — Shipping gateway (Empty, Bring, Consignor, Postnord, etc)
- `merchantId`: string, nullable — Id for Authentication(can be required by provider)
- `merchantSecret`: string, nullable — Password for Authentication(can be required by provider)
- `apiToken`: string, nullable — Api token for Authentication(can be required by provider)
- `customerNumber`: string, nullable — Some providers requires a customer number for each request
- `customerReturnNumber`: string, nullable — Some providers requires a customer number for each return booking request
- `customerName`: string, nullable — Account owner/name (Web shop as)
- `customerEmail`: string, nullable — Account owner email
- `baseUrl`: string, nullable — Url to provider api. Test or production
- `trackingUrl`: string, nullable — Url to parcel tracking
- `logoUrl`: string, nullable — Provider logo
- `vueTemplate`: string, nullable — Internal oms template
- `displayInOms`: boolean — Visible in Oms GUI
- `isTest`: boolean — Used by Bring and PostNord, to set correct values, if testing
- `bookTransfer`: boolean — Used by Logistra for transfer booking
- `providerSendReturnLabelOnEmail`: boolean — Used by Logistra to send return label on email, not print
- `validOnMarkets`: List<string>, nullable — Markets this provider is valid for
- `shipmentOptions`: List<[`OmniumShipmentOption`](OmniumShipmentOption.md)>, nullable — List of shipment options(available shipping products)
- `addProductNamesToLabel`: boolean — If true, and supported by provider, AlternativeProductName or product code will be added to shipping label
- `addTaxOnProviderPrice`: boolean — Should tax be added to provider shipping cost
- `properties`: List<[`OmniumPropertyItem`](OmniumPropertyItem.md)>, nullable — Custom properties
- `authSettings`: List<[`OmniumShippingProviderAuthSettings`](OmniumShippingProviderAuthSettings.md)>, nullable — If secrets per store or market is needed
