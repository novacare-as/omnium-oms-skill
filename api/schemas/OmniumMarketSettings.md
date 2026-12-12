# OmniumMarketSettings

The settings of one market.

**Fields:**

- `marketId`: string, nullable — Unique market ID (ENG, NOR, SWE, etc)
- `marketName`: string, nullable — Name of market
- `isDefaultMarket`: boolean — True if market should be used by default for new orders
- `isActive`: boolean — True if market is active. False if temporary unavailable.
- `isTaxExcluded`: boolean — True if tax should not be added to orders
- `showOrderLinesExTax`: boolean — True if order line should be displayed without tax, typically for US markets.
- `language`: string, nullable — Market language name (English, Norwegian, German, etc...)
- `languageCode`: string, nullable — Market language code (two letter ISO: no, en, etc...)
- `isoLanguageCode`: string, nullable — ISO Language/Region-code (en-US, nb-NO, de-DE, etc...)
- `countryCode`: string, nullable — Two letter country code ("EN", "NO", etc...)
- `currency`: string, nullable — Default market currency (USD, EUR, NOK etc)
- `cashLimit`: number (decimal), nullable — The cash limit of one POS order, in the market currency: a cash payment that would bring the cash paid on the order to this amount is refused. Null uses the legal limit of the market's country, 0 turns the limit off.
- `productContentLanguage`: string, nullable — Default market content language for products (en, se, no, etc)
- `phoneNumberFormat`: string, nullable — Regular expression for valid phone number format
- `shipmentOptions`: List<[`OmniumShipmentOption`](OmniumShipmentOption.md)>, nullable — List of shipment options available for market
- `allocationSettings`: [`OmniumAllocationSettingsOverride`](OmniumAllocationSettingsOverride.md)
- `numberOptions`: List<[`OmniumNumberOptions`](OmniumNumberOptions.md)>, nullable — List of market specific number options
- `emailClientSettings`: [`OmniumEmailClientSettings`](OmniumEmailClientSettings.md)
- `connectors`: List<[`OmniumConnectorOptions`](OmniumConnectorOptions.md)>, nullable — List of market specific connector options
- `returnCharges`: [`OmniumReturnCharges`](OmniumReturnCharges.md)
- `marketGroupId`: string, nullable — Used for CompanyId in D365, but can also be used as a key to group multiple markets
- `marketGroupLabel`: string, nullable — Used for labeling market groups in UI
- `marketType`: string, nullable — B2C / B2B / Possible other values for other tenants
- `defaultTaxRate`: number (decimal), nullable — Default tax rate for market
- `defaultVatType`: number (decimal), nullable — Default vat type (vat type in accounting systems: 3, 52, etc)
- `defaultPaymentType`: string, nullable — Will automatically be set when creating a new cart for the current market
- `defaultStoreId`: string, nullable — If set, this store is used as default store on new carts for this market. Prioritized over the customer's stores and the default warehouse, but not over the user's own store context.
- `properties`: List<[`OmniumPropertyItem`](OmniumPropertyItem.md)>, nullable — Custom properties
- `websiteUrl`: string, nullable — The URL of the web shop of the market. Product alerts put it in front of a relative product URL, and newsletter, customer club and rating messages use it.
- `documentFooter`: string, nullable — Footer in documents like order receipt pdf. Used as fallback if store does not have value in DocumentFooter prop
- `logoUrl`: string, nullable — Can be used to get market specific logo on order confirmation and receipt pdf.
- `templateSettings`: [`OmniumTemplateSettings`](OmniumTemplateSettings.md)
- `phoneFormatSettings`: [`OmniumPhoneFormatSettings`](OmniumPhoneFormatSettings.md)
