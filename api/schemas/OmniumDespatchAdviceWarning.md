# OmniumDespatchAdviceWarning

A problem in a despatch advice that did not stop the intake.

**Fields:**

- `code`: string, nullable — The kind of problem, such as `DespatchAdviceItemNotFound` or `DespatchAdviceSsccCheckDigit`.
- `message`: string, nullable — The problem in words.
- `reference`: string, nullable — What the warning is about: a package, a barcode or an order line.
