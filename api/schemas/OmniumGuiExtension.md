# OmniumGuiExtension

An extension of the Omnium UI. It adds a button, menu item, panel or tab to an area of the UI, which can show a page
in an iframe and a form, and which logs an event and can call a webhook when the user triggers it.

**Fields:**

- `name`: string, nullable — The name of the extension. Omnium shows it on the button, menu item or tab that opens the extension, and uses it to find the extension when a user triggers it.
- `nameTranslateKey`: string, nullable — The translation key for `Name`. When the key has a translation, Omnium shows the translation instead of `Name`.
- `header`: string, nullable — The title of the extension. Omnium shows it as the title of the modal, the panel and the confirmation dialog of the extension.
- `headerTranslateKey`: string, nullable — The translation key for `Header`. When the key has a translation, Omnium shows the translation instead of `Header`.
- `description`: string, nullable — A text for the user that Omnium shows in the modal, the panel and the confirmation dialog of the extension. In the modal, a description with HTML tags shows as HTML.
- `descriptionTranslateKey`: string, nullable — The translation key for `Description`. When the key has a translation, Omnium shows the translation instead of `Description`.
- `buttonText`: string, nullable — The text of the button in the extension that triggers it. Empty shows no button.
- `buttonTextTranslateKey`: string, nullable — The translation key for `ButtonText`. When the key has a translation, Omnium shows the translation instead of `ButtonText`.
- `properties`: List<[`OmniumPropertyItem`](OmniumPropertyItem.md)>, nullable — The form fields that the user fills in before triggering the extension. Omnium adds the values to the event in the event log and sends them to the webhook.
- `guiExtensionArea`: string, nullable — The area of the UI where the extension shows, for example `orderEditManage`, `orderContextMenu`, `editProductTab` or `customView`.
- `iconCssClass`: string, nullable — The CSS class of the icon that Omnium shows next to the name in menus, for example `o-icons-export`.
- `webhookUrl`: string, nullable — The URL that Omnium calls with the event as JSON when a user triggers the extension. The response can be a validation result with a message that Omnium shows to the user. Empty means that Omnium only logs the event.
- `webhookRequestHeaders`: List<[`OmniumPropertyItem`](OmniumPropertyItem.md)>, nullable — The HTTP headers of the webhook call, for example an authorization header. A secret: each value is "•••" when it has a value.
- `webhookHttpVerb`: string, nullable — The HTTP method of the webhook call: `POST` or `GET`. Empty or any other value means `POST`.
- `iframeUrl`: string, nullable — The URL of a page that the extension shows in an iframe. Placeholders in double braces get their values, for example {{tenantId}}, {{language}}, {{selectedStoreIds}} or {{order.customerPhone}} for a field of the current object.
- `tags`: List<string>, nullable — Tags that limit the extension to objects with one of the tags, for example orders with the tag. Empty shows the extension for all objects in its area.
- `marketIds`: List<string>, nullable — The markets the extension shows in. Null or empty shows it in all markets.
