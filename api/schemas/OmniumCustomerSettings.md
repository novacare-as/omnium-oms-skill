# OmniumCustomerSettings

Settings for customers.

**Fields:**

- `isB2BGetOrCreateFromOrderDisabled`: boolean — When true, Omnium does not create business (B2B) customers automatically when it processes orders.
- `isB2CGetOrCreateFromOrderDisabled`: boolean — When true, Omnium does not create private (B2C) customers automatically when it processes orders.
- `isB2BGetOrCreateDisabled`: boolean — When true, the automatic get-or-create of business (B2B) customers is off in all API endpoints.
- `isB2CGetOrCreateDisabled`: boolean — When true, the automatic get-or-create of private (B2C) customers is off in all API endpoints.
- `punchOutSettings`: [`OmniumPunchOutSettings`](OmniumPunchOutSettings.md)
- `requiredAddressProperties`: List<string>, nullable — The address fields that users must fill in when they edit an address in the UI.
- `requiredFieldsForMembership`: List<string>, nullable — Customer fields (Email, Phone) a customer must have to become a customer club member from the POS. Empty means none
- `defaultProperties`: List<[`OmniumDefaultPropertyItem`](OmniumDefaultPropertyItem.md)>, nullable — Property definitions for customers.
- `useExternalBonusPointsProvider`: boolean — When true, the customer card shows the bonus point balance of the customer from the external provider.
- `useStatsCustomerQueues`: boolean — If set, private customers will be copied to statsCustomers
- `tagSettings`: List<[`OmniumTagSettings`](OmniumTagSettings.md)>, nullable — Tags that users can set on customers.
- `b2CConsentTypes`: List<[`OmniumConsentType`](OmniumConsentType.md)>, nullable — Configured consent types for private (B2C) customers
- `b2BConsentTypes`: List<[`OmniumConsentType`](OmniumConsentType.md)>, nullable — Configured consent types for business (B2B) customers
- `requireUniqueCustomerEmails`: boolean, nullable — When creating customers through the UI, email uniqueness will be validated.
- `requireUniqueCustomerPhoneNumbers`: boolean, nullable — When creating customers through the UI, the uniqueness of the phone number will be validated.
- `requireUniqueCustomerPerMarket`: boolean, nullable — Narrows the e-mail / phone uniqueness check to the markets of the customer being created or edited, so the same e-mail or phone number can exist once per market. A candidate is a duplicate when it shares a MarketId or an AdditionalMarketId, or when it is global or has no market of its own and therefore belongs to every market. With no market on the customer being checked there is nothing to scope by and the check stays global.
- `requireUniqueCustomerPerMarketGroup`: boolean, nullable — The same as `RequireUniqueCustomerPerMarket`, one level up: the check is narrowed to the market groups of the customer being created or edited. A candidate is a duplicate when it shares a MarketGroupId, a market of the customer, or a market that belongs to one of those groups - so a market outside every group is still checked on its own. MarketGroupId is only stamped on a customer when ShouldOrderMarketGroupIdBeSavedOnCustomer is on.
- `phoneNumberRequireCountryCode`: boolean, nullable — Customers that are created using the UI will be required to have a valid phone number with a country code
- `customerIdField`: string, nullable — If set, customers created via the UI will use this field as the ID.
- `businessCustomerIdField`: string, nullable — If set, business customers created via the UI will use this field as the ID.
- `requireStoreIdsForAccess`: boolean — If set, customers without store IDs are invisible to Omnium users without access to all stores.
- `allowCrossStoreCustomerSearch`: boolean — When enabled, customer search ignores store scope entirely - both the user's store access and any active store selection in the UI. Searches always span all stores regardless of the selected store, so users can find customers in stores they don't have access to. Market scope (where applied) is still respected.
- `highlightedExternalIds`: List<string>, nullable — The provider names of the external IDs that the customer lists show on each customer.
- `highlightedProperties`: List<string>, nullable — The property keys whose values show on customers in the customer lists and on the customer page.
- `relationTypes`: List<[`OmniumCustomerRelationType`](OmniumCustomerRelationType.md)>, nullable — The relation types that users can set on relations between customers. A type can mark the related customer as a goods receiver or an invoice receiver for carts and orders.
- `contactRoleTypes`: List<[`OmniumCustomerContactRole`](OmniumCustomerContactRole.md)>, nullable — The roles that users can give contacts. When the list is not empty, a contact must have a role.
- `filterOnGlobalConsents`: boolean — When true, the customer segmentation report can filter customers by their consents.
- `isStreetNumberSeparated`: boolean — If true, street number is stored (and visible in UI) as separate field
- `updateCustomerOnEditShipmentAddress`: boolean — When enabled, the customer's address will be updated when the shipment address is modified on an order.
- `exportPrivateCustomers`: boolean, nullable — If set, private customers are exported to external systems when updated
- `copyConsentsToCustomerClubMember`: boolean, nullable — When a private customer is saved, its consents are copied to the membership, and when a member's consents change, they are copied back to the customer.
- `privateCustomerPhoneFormatSettings`: [`OmniumPhoneFormatSettings`](OmniumPhoneFormatSettings.md)
- `businessCustomerPhoneFormatSettings`: [`OmniumPhoneFormatSettings`](OmniumPhoneFormatSettings.md)
- `customerFacets`: List<[`OmniumProductFacet`](OmniumProductFacet.md)>, nullable — The customer fields that the customer segmentation search counts as facets.
- `contactPersonTag`: string, nullable — When set, private customers with this tag are treated as contact persons for business customers.
- `isCustomerReferenceDigitsOnly`: boolean — When enabled, the customer reference (requisition number) on carts and orders may only contain digits. The in-store app accepts digits only, and CustomerReferenceValidator rejects any other reference.
- `customerReferencePaymentMethods`: List<string>, nullable — Payment method names (`PaymentMethodName`) for which the customer reference is asked for and required. When empty, it is asked for whatever the payment method.
- `customerReferenceFields`: List<[`OmniumCustomerReferenceField`](OmniumCustomerReferenceField.md)>, nullable — The fields the in-store app asks for in the customer reference dialog of a business customer, in this order. When empty, the dialog asks for the customer reference and an invoice comment.

**Used directly by endpoints in:**

- [Settings](../endpoints/settings.md)
