# OmniumInventoryCountItemCount

The quantity one count session counted on a line. The counted quantity of the line is the sum of its counts.

**Fields:**

- `countSessionId`: string, nullable — ID of the count session, or null for the quantity counted without a session
- `countSessionName`: string, nullable — Name of the count session
- `userId`: string, nullable — ID of the user who started the count session
- `userName`: string, nullable — Name of the user who started the count session
- `countedQuantity`: number (decimal) — Quantity the session counted
- `scannedQuantity`: number (decimal) — Quantity the session scanned with RFID
- `created`: string (date-time) — Date and time the session first counted the SKU
- `modified`: string (date-time) — Date and time the session last saved its count of the SKU
