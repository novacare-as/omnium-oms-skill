# OmniumFormatting

The time zone, culture and date formats for texts that Omnium writes.

**Fields:**

- `timeZone`: string, nullable — The time zone of the tenant, for example Europe/Oslo.
- `friendlyDateAndTimeFormat`: string, nullable — Not in use. Omnium does not read this value.
- `dateAndTimeFormat`: string, nullable — How Omnium writes a date and time in emails, SMS messages and other texts, for example dd.MM.yyyy HH:mm.
- `dateFormat`: string, nullable — How Omnium writes a date without a time in emails, SMS messages and other texts, for example dd.MM.yyyy.
- `timeFormat`: string, nullable — Not in use. Omnium does not read this value.
- `culture`: string, nullable — The culture for dates, numbers and month names in emails, SMS messages and other texts that Omnium writes, for example nb-NO or en-US.
- `phoneNumberPrefixForSearch`: string, nullable — The prefix that Omnium adds to a phone number without a prefix when it finds the orders of a customer by phone number, and when it finds customers in Sitoo. For example +47.
- `timeZoneOverrides`: List<[`OmniumTimeZoneOverride`](OmniumTimeZoneOverride.md)>, nullable — Other time zones for some stores, markets or market groups. For a store, Omnium uses the override for the store, then for its market, then for its market group, and else `TimeZone`.
