# OmniumPhoneFormat

A fallback phone number format for one country calling code.

**Fields:**

- `countryCode`: string, nullable — The country calling code without a plus, for example 47. A number that starts with this code, or that has the expected length without it, is read as a number with this country code.
- `minExpectedNumberLength`: integer (int32), nullable — Excluding country code
- `maxExpectedNumberLength`: integer (int32), nullable — Excluding country code
