# OmniumPhoneFormatSettings

How Omnium formats the phone number of a customer that it creates or updates from an order. A number that
Omnium cannot read stays as it is.

**Fields:**

- `requireCountryCode`: boolean, nullable — Writes the number in international format, with the country code. Takes precedence over `RemoveCountryCode`.
- `removeCountryCode`: boolean, nullable — Writes the national number, without the country code. Not used when `RequireCountryCode` is true.
- `usePlusInCountryCode`: boolean, nullable — With `RequireCountryCode`, writes the country code with a plus, for example +4791234567. Without this value and `UseZeroZeroInCountryCode`, the number has no prefix, for example 4791234567.
- `useZeroZeroInCountryCode`: boolean, nullable — With `RequireCountryCode`, writes the country code with 00, for example 004791234567. Takes precedence over `UsePlusInCountryCode`.
- `defaultCountryCode`: string, nullable — The two-letter region code, for example NO, that a number without a country code is read in.
- `expectedPhoneNumberFormats`: List<[`OmniumPhoneFormat`](OmniumPhoneFormat.md)>, nullable — Fallback formats for a number of digits only that cannot be read with `DefaultCountryCode`. Omnium tries them in order and uses the first one that matches the length of the number.
