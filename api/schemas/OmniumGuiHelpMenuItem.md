# OmniumGuiHelpMenuItem

A link of the tenant in the help menu of the Omnium UI.

**Fields:**

- `name`: string, nullable — The text of the link in the help menu.
- `nameTranslateKey`: string, nullable — Not in use. Omnium does not read this value.
- `description`: string, nullable — Not in use. Omnium does not read this value.
- `descriptionTranslateKey`: string, nullable — Not in use. Omnium does not read this value.
- `routes`: List<string>, nullable — The names of the UI pages where the help menu shows the link, for example `orders` or `editorder`. A link without a page never shows.
- `iconCssClass`: string, nullable — The CSS class of the icon next to the link, for example `o-icons-order`. Empty shows `o-icons-file`.
- `url`: string, nullable — The address that the link opens in a new browser tab.
- `iframe`: boolean — Not in use. Omnium does not read this value.
