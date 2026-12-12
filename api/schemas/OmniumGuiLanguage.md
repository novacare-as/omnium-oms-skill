# OmniumGuiLanguage

A language that users can select for the Omnium UI.

**Fields:**

- `languageCode`: string, nullable — The code of the language, for example `nb`, `en`, `sv` or `de`.
- `translateKey`: string, nullable — Not in use. Omnium does not read this value.
- `displayName`: string, nullable — The name of the language in the language menu of the user.
- `isEnabled`: boolean — When true, users can select the language. When false, the language menu does not show it.
