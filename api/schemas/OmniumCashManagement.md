# OmniumCashManagement

Represents cash management details for a cash register, tracking expected vs. actual cash amounts.

**Fields:**

- `cashIn`: number (decimal) — Opening cash amount when the register was opened.
- `cashSalesRefunds`: number (decimal) — Net cash from sales and refunds during the register period.
- `cashPetty`: number (decimal) — Petty cash withdrawals (small expenses paid from register).
- `cashBank`: number (decimal) — Cash deposited to bank during the register period.
- `cashExpected`: number (decimal) — Calculated expected cash amount in the register (opening + sales - refunds - petty - bank).
- `cashCounted`: number (decimal) — Actual cash amount counted when closing the register. 0 when the drawer was not counted.
- `cashDiff`: number (decimal) — Difference between expected and counted cash (CashCounted - CashExpected). Positive indicates overage, negative indicates shortage. For Omnium's own Z-reports it is the difference the In-Store app and the Z-report PDF show: the counted cash against what the drawer should hold when it is counted (opening float, cash sales and cash in, less the cash taken out during the period). The take-out at closing happens after the count, so it is not subtracted, while CashExpected subtracts it; the difference therefore does not always equal CashCounted - CashExpected. 0 when the drawer was not counted.
- `cashBankFinal`: number (decimal) — Final amount deposited to bank after closing.
- `cashBankFinalBagId`: string, nullable — The id of the money bag (night safe bag) that CashBankFinal was deposited in, as the POS registered it at closing. Null when the POS has no bag id or no cash was deposited. A store total lists the distinct bag ids of its registers separated by ", ".
- `cashOut`: number (decimal) — Cash removed from register when closing (e.g., for deposit or safe).
