# OmniumTenantSettings

The settings of a tenant.

**Fields:**

- `tenantId`: string, nullable — The ID of the tenant.
- `name`: string, nullable — The name of the tenant. Omnium shows it as the sender name of comment emails, in invitations and as {TENANT_NAME} in gift card emails.
- `orderTypes`: List<[`OmniumOrderType`](OmniumOrderType.md)>, nullable — The order types of the tenant, with their order statuses and workflow steps.
- `orderSettings`: [`OmniumOrderSettings`](OmniumOrderSettings.md)
- `shippingProviders`: List<[`OmniumShippingProviderSettings`](OmniumShippingProviderSettings.md)>, nullable — The shipping providers of the tenant, with their shipment options.
- `paymentTypes`: List<[`OmniumPaymentSettings`](OmniumPaymentSettings.md)>, nullable — The payment methods of the tenant and the payment providers that they use.
- `paymentConfiguration`: [`OmniumPaymentConfiguration`](OmniumPaymentConfiguration.md)
- `clickAndCollectSettings`: [`OmniumClickAndCollectSettings`](OmniumClickAndCollectSettings.md)
- `exportSettings`: [`OmniumExportSettings`](OmniumExportSettings.md)
- `pickListSettings`: [`OmniumPickListSettings`](OmniumPickListSettings.md)
- `connectors`: List<[`OmniumConnectorOptions`](OmniumConnectorOptions.md)>, nullable — The connectors to external systems.
- `scheduledTaskSettings`: List<[`OmniumScheduledTaskSettings`](OmniumScheduledTaskSettings.md)>, nullable — The scheduled tasks of the tenant.
- `backgroundTaskSettings`: List<[`OmniumBackgroundTaskSettings`](OmniumBackgroundTaskSettings.md)>, nullable — The background tasks of the tenant.
- `emailClientSettings`: [`OmniumEmailClientSettings`](OmniumEmailClientSettings.md)
- `productSettings`: [`OmniumProductSettings`](OmniumProductSettings.md)
- `promotionManagement`: [`OmniumPromotionManagementSettings`](OmniumPromotionManagementSettings.md)
- `recommendationsSettings`: [`OmniumRecommendationsSettings`](OmniumRecommendationsSettings.md)
- `inventoryManagement`: [`OmniumInventoryManagementSettings`](OmniumInventoryManagementSettings.md)
- `cartSettings`: [`OmniumCartSettings`](OmniumCartSettings.md)
- `customerSettings`: [`OmniumCustomerSettings`](OmniumCustomerSettings.md)
- `projectSettings`: [`OmniumProjectSettings`](OmniumProjectSettings.md)
- `customerClubSettings`: [`OmniumCustomerClubSettings`](OmniumCustomerClubSettings.md)
- `numberOptions`: List<[`OmniumNumberOptions`](OmniumNumberOptions.md)>, nullable — The number series for orders, customers, products, deliveries and other documents. A number series on a market comes first. Then comes a number series here for the market group of the market, and then a number series here without a market group.
- `logoUrl`: string, nullable — The URL of the logo of the tenant. Omnium shows it in the UI and uses it in notification templates and prints. A store or a market with its own logo uses that logo instead.
- `globalAlertMessage`: string, nullable — A message that Omnium shows to all users in a banner at the top of the UI, for example before planned maintenance. Empty shows no banner.
- `defaultLanguage`: string, nullable — The language of the Omnium UI for users who have not selected a language.
- `salesChannels`: List<string>, nullable — The sales channels that users can select on carts and orders. Empty means the built-in list: Web, Facebook, PhysicalStore, Phone and Support.
- `standardEmailAddress`: string, nullable — The sender address of emails. A market with its own sender address in its email client settings uses that address. Empty means the sender address in the email client settings.
- `standardSmsSender`: string, nullable — The number or name that SMS messages are sent from when the SMS client has no sender.
- `invites`: [`OmniumInvites`](OmniumInvites.md)
- `formattingSettings`: [`OmniumFormatting`](OmniumFormatting.md)
- `disableFeatures`: [`OmniumDisableFeatures`](OmniumDisableFeatures.md)
- `defaultTaxRate`: number (decimal) — The tax rate for a market that has no tax rate, for example for shipping fees, price lists and promotions.
- `storeSettings`: [`OmniumStoreSettings`](OmniumStoreSettings.md)
- `properties`: List<[`OmniumPropertyItem`](OmniumPropertyItem.md)>, nullable — Custom properties
- `environment`: string, nullable — Development / Test / Production
- `modified`: string (date-time) — The time in UTC when the tenant settings were last saved.
- `markets`: List<[`OmniumMarketSettings`](OmniumMarketSettings.md)>, nullable — The markets of the tenant.
- `marketGroups`: List<[`OmniumMarketGroupSettings`](OmniumMarketGroupSettings.md)>, nullable — The market groups of the tenant. A market group can have templates and email client settings for its markets.
- `smsClientSettings`: List<[`OmniumSmsClientSettings`](OmniumSmsClientSettings.md)>, nullable — SMS providers
- `defaultTemplateSettings`: [`OmniumTemplateSettings`](OmniumTemplateSettings.md)
- `pdfSettings`: [`OmniumPdfSettings`](OmniumPdfSettings.md)
- `completionRateSettings`: [`OmniumCompletionRateSettings`](OmniumCompletionRateSettings.md)
- `aiAssistant`: [`OmniumAiAssistantSettings`](OmniumAiAssistantSettings.md)
- `caseSettings`: [`OmniumCaseSettings`](OmniumCaseSettings.md)
- `commentSettings`: [`OmniumCommentSettings`](OmniumCommentSettings.md)
- `reportSettings`: [`OmniumReportSettings`](OmniumReportSettings.md)
- `accountingSettings`: [`OmniumAccountingSettings`](OmniumAccountingSettings.md)
- `darkModeLogoUrl`: string, nullable — Shown in Omnium when dark mode is on. Empty shows the regular logo on a light plate.
- `purchaseOrderSettings`: [`OmniumPurchaseOrderSettings`](OmniumPurchaseOrderSettings.md)
- `allocationSettings`: [`OmniumAllocationSettings`](OmniumAllocationSettings.md)
- `advancedSettings`: [`OmniumAdvancedSettings`](OmniumAdvancedSettings.md)
- `guiSettings`: [`OmniumGuiSettings`](OmniumGuiSettings.md)
- `roundingSettings`: [`OmniumRoundingSettings`](OmniumRoundingSettings.md)
- `posSettings`: [`OmniumPosSettings`](OmniumPosSettings.md)

**Used directly by endpoints in:**

- [Settings](../endpoints/settings.md)
