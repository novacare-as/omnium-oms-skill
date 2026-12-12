# OmniumCancellationType

An order line cancellation type. On a claim's product lines it is the reason code, and the project types it is
linked to limit where it can be chosen once ProjectSettings.IsCancellationCodeFilterEnabled is on.

**Fields:**

- `id`: string, nullable — The ID.
- `translationKey`: string, nullable — The translation key for the text.
- `projectTypeIds`: List<string>, nullable — The IDs of the project types that the cancellation type is linked to. When ProjectSettings.IsCancellationCodeFilterEnabled is on, a claim of one of these project types offers this type as a reason code.
