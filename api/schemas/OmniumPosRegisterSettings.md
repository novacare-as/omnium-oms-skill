# OmniumPosRegisterSettings

How the In-Store App registers of the tenant handle the cash in the drawer.

**Fields:**

- `cashReasonCodes`: List<[`OmniumCashReasonCode`](OmniumCashReasonCode.md)>, nullable — The reasons the cashier picks from on a cash in or cash out. When a direction has at least one code, the app asks for one on every cash in or cash out in that direction, and the reason the cashier types becomes a comment beside it. With no code for a direction the reason stays optional free text.
