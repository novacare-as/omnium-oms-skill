# OmniumZReportStoreTotal

The Z-reports of one store's registers in a period, and the store total they add up to.
The store total is a summary for the store, not a Z-report: a Z-report belongs to one register, with its
own number, operator and accumulated grand total, so those are only on the register Z-reports in Omnium.Public.Orders.Models.ZreportModels.OmniumZReportStoreTotal.ZReports.

**Fields:**

- `storeId`: string, nullable — The store the Z-reports belong to.
- `storeName`: string, nullable — The name of the store.
- `companyName`: string, nullable — Name of the company operating the store.
- `vatNumber`: string, nullable — The company's VAT or organization number.
- `address`: [`OmniumAddress`](OmniumAddress.md)
- `currencyCode`: string, nullable — The currency of all amounts in the total (3-letter ISO 4217). Z-reports in different currencies are never added up: a store with registers in two currencies gets a total for each currency. Null when the Z-reports have no currency (see Omnium.Public.Orders.Models.ZreportModels.OmniumZReport.CurrencyCode).
- `fromDate`: string (date-time) — The start of the period the Z-reports were requested for.
- `toDate`: string (date-time) — The end of the period the Z-reports were requested for.
- `registerCount`: integer (int32) — The number of registers with a Z-report in the total.
- `zReports`: List<[`OmniumZReport`](OmniumZReport.md)>, nullable — The register Z-reports the total adds up, ordered by register and Z-report number. They are the same Z-reports as GetOmniumZReports returns for the store.
- `sales`: [`OmniumZReportTotal`](OmniumZReportTotal.md)
- `salesTotalNet`: number (decimal) — Total sales of all registers, excluding VAT.
- `salesItemsCount`: integer (int32) — Number of items sold on all registers.
- `returns`: [`OmniumZReportTotal`](OmniumZReportTotal.md)
- `refundTotalNet`: number (decimal) — Total returns of all registers, excluding VAT.
- `refundItemsCount`: integer (int32) — Number of items returned on all registers.
- `grandZReportTotal`: [`OmniumZReportTotal`](OmniumZReportTotal.md)
- `receiptCount`: integer (int32) — Number of receipts on all registers.
- `drawerOpenings`: integer (int32) — Number of drawer openings on all registers.
- `roundOff`: number (decimal) — Rounding adjustments on all registers.
- `summarySalesTax`: number (decimal) — VAT on the sales of all registers.
- `summaryRoundOff`: number (decimal) — Rounding in the summaries of all registers.
- `summarySubtotal`: number (decimal) — Sales excluding VAT in the summaries of all registers.
- `discountSales`: List<[`OmniumDiscountSale`](OmniumDiscountSale.md)>, nullable — Discounts on sales, merged by voucher code.
- `discountRefunds`: List<[`OmniumDiscountRefund`](OmniumDiscountRefund.md)>, nullable — Discounts on returns, merged by voucher code.
- `productGroupings`: List<[`OmniumProductGroupings`](OmniumProductGroupings.md)>, nullable — Sales by product group, merged by product group name and VAT rate.
- `productGroupRefunds`: List<[`OmniumProductGroupRefund`](OmniumProductGroupRefund.md)>, nullable — Returns by product group, merged by product group name and VAT rate.
- `vatGroups`: List<[`OmniumVatGroup`](OmniumVatGroup.md)>, nullable — Sales by VAT group, merged by VAT group name and rate.
- `vatGroupRefunds`: List<[`OmniumVatGroupRefund`](OmniumVatGroupRefund.md)>, nullable — Returns by VAT group, merged by VAT group name and rate.
- `payments`: List<[`OmniumZReportPayment`](OmniumZReportPayment.md)>, nullable — Sales by payment method, merged by payment method name, with the sub-payments merged by name.
- `paymentRefunds`: List<[`OmniumPaymentRefund`](OmniumPaymentRefund.md)>, nullable — Returns by payment method, merged by payment method name, with the sub-payments merged by name.
- `currencyConversions`: List<[`OmniumCurrencyConversions`](OmniumCurrencyConversions.md)>, nullable — Foreign currency in the drawers, merged by currency code.
- `salesType`: [`OmniumSalesType`](OmniumSalesType.md)
- `practice`: [`OmniumPractice`](OmniumPractice.md)
- `cashManagement`: [`OmniumCashManagement`](OmniumCashManagement.md)

**Used directly by endpoints in:**

- [POS | Reports](../endpoints/pos/reports.md)
