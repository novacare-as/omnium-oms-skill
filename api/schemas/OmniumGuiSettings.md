# OmniumGuiSettings

Settings for the Omnium UI: GUI extensions, links in the help menu and the languages that users can select.

**Fields:**

- `guiExtensions`: List<[`OmniumGuiExtension`](OmniumGuiExtension.md)>, nullable — The extensions that add buttons, menu items, panels and tabs to the Omnium UI. In the UI, a user sees only the extensions for the markets that the user has access to.
- `guiHelpMenuItems`: List<[`OmniumGuiHelpMenuItem`](OmniumGuiHelpMenuItem.md)>, nullable — Help menu links
- `guiLanguages`: List<[`OmniumGuiLanguage`](OmniumGuiLanguage.md)>, nullable — The languages that users can select in the Omnium UI, in the order of the language menu. Empty means the built-in languages.
- `isPartialSettingsSaveEnabled`: boolean — Pilot toggle for per-card partial saves in the settings GUI. When enabled, converted settings panels save field-level patches per card instead of relying solely on the global publish; unconverted panels are unaffected.
