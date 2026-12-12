# OmniumRfidSettings

Settings for RFID tags.

**Fields:**

- `isEnabled`: boolean — Enables RFID features: the EPC tag view in the product UI and, later, EPC flows in the InStore app.
- `gs1CompanyPrefix`: string, nullable — The tenant's GS1 company prefix (6-12 digits), used when generating SGTIN-96 EPCs for own labels and for telling own tags apart from supplier source tags.
