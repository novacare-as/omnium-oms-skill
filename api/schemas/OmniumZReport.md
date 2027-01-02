# OmniumZReport

Represents a Z-Report, a financial summary report generated when closing a cash register or POS terminal.
Contains sales, returns, payment methods, and cash management information for a specific register period.

**Fields:**

- `zreportId`: string, nullable — Unique identifier for this Z-Report.
- `zReportNumber`: integer (int64), nullable — The register's running Z-Report number. Null for reports from a connected POS system that does not number them.
- `companyName`: string, nullable — Name of the company operating the store.
- `storeId`: string, nullable — Unique identifier of the store where this report was generated.
- `storeName`: string, nullable — Name of the store where this report was generated.
- `registerId`: string, nullable — Unique identifier of the register (cash register/POS terminal) that generated this report.
- `registerDesignation`: string, nullable — The register's designation (kassabeteckning): the number its control system gave it, or the register id for a register without one. Null for reports taken before it was recorded and for reports from a connected POS system.
- `registerIdNumber`: string, nullable — The register's ID number on a register that follows the Norwegian cash register rules (kassasystemforskrifta § 2-8-2 d): the tenant's licence number completed by the register id, as "{tenant}-{register}". Null for other registers, for reports taken before it was recorded and for reports from a connected POS system.
- `dateCreated`: string (date-time) — Date and time when the Z-Report was created/generated.
- `vatNumber`: string, nullable — VAT registration number or company identifier used for tax purposes.
- `user`: string, nullable — Name of the staff member who operated the register or generated this report.
- `address`: [`OmniumAddress`](OmniumAddress.md)
- `currencyCode`: string, nullable — Primary currency code for this register (ISO 4217 three-letter code, e.g., "USD", "EUR", "SEK"). For Omnium's own Z-reports it is the currency of the store's markets, and null when the store has no markets or its markets use different currencies.
- `comment`: string, nullable — Optional comment or notes entered by staff when closing the register.
- `discountSales`: List<[`OmniumDiscountSale`](OmniumDiscountSale.md)>, nullable — Discounts applied to sales transactions during this register period.
- `discountRefunds`: List<[`OmniumDiscountRefund`](OmniumDiscountRefund.md)>, nullable — Discounts applied to return/refund transactions during this register period.
- `productGroupings`: List<[`OmniumProductGroupings`](OmniumProductGroupings.md)>, nullable — Sales grouped by product category or product group. A product group with items at several VAT rates is listed once per rate, each entry stating its rate in VatValue.
- `productGroupRefunds`: List<[`OmniumProductGroupRefund`](OmniumProductGroupRefund.md)>, nullable — Refunds/returns grouped by product category or product group. A product group with items at several VAT rates is listed once per rate, each entry stating its rate in VatValue.
- `vatGroups`: List<[`OmniumVatGroup`](OmniumVatGroup.md)>, nullable — Sales grouped by VAT rate or tax code.
- `vatGroupRefunds`: List<[`OmniumVatGroupRefund`](OmniumVatGroupRefund.md)>, nullable — Refunds/returns grouped by VAT rate or tax code.
- `receiptCount`: integer (int32) — Total number of receipts printed during this register period.
- `drawerOpenings`: integer (int32) — Number of times the cash drawer was manually opened (excluding automatic openings during transactions).
- `goodsSoldQuantity`: number (decimal), nullable — The quantity of goods sold: the sold units that are not a service, a gift card or a deposit. Null for reports taken before it was counted and for reports from a connected POS system.
- `servicesSoldQuantity`: number (decimal), nullable — The quantity of services sold: shipping, subscriptions, rentals and the product types the tenant sells as a service. Null for reports taken before it was counted and for reports from a connected POS system.
- `otherReductionCount`: integer (int32), nullable — The number of other registrations that lowered the sales: lines with an open price set below the catalog price, and sale lines with a negative amount. Returns and discounts are stated apart. Null for reports taken before they were counted.
- `otherReductionAmount`: number (decimal), nullable — The amount the other registrations lowered the sales by, as a positive amount. See Omnium.Public.Orders.Models.ZreportModels.OmniumZReport.OtherReductionCount.
- `sales`: [`OmniumZReportTotal`](OmniumZReportTotal.md)
- `salesTotalNet`: number (decimal) — The net sales amount (excluding VAT/tax).
- `salesItemsCount`: integer (int32) — Total number of individual items sold (not transactions, but actual product units).
- `returns`: [`OmniumZReportTotal`](OmniumZReportTotal.md)
- `refundTotalNet`: number (decimal) — The net refund amount (excluding VAT/tax).
- `refundItemsCount`: integer (int32) — Total number of individual items refunded (not transactions, but actual product units).
- `grandZReportTotal`: [`OmniumZReportTotal`](OmniumZReportTotal.md)
- `grandTotalSales`: number (decimal) — The total gross money value for all sales.
- `grandTotalRefund`: number (decimal) — The total gross money value for all refunds.
- `roundOff`: number (decimal) — Rounding adjustment applied to transactions (e.g., for cash payments that need rounding to nearest coin).
- `summarySalesTax`: number (decimal) — Total sales tax/VAT amount in the summary.
- `summaryRoundOff`: number (decimal) — Total rounding adjustments in the summary.
- `summarySubtotal`: number (decimal) — Subtotal amount before tax and rounding adjustments.
- `salesTaxesSales`: List<object>, nullable — Detailed sales tax breakdown for sales transactions (format varies by POS system).
- `salesTaxesRefund`: List<object>, nullable — Detailed sales tax breakdown for refund transactions (format varies by POS system).
- `currencyConversions`: List<[`OmniumCurrencyConversions`](OmniumCurrencyConversions.md)>, nullable — Foreign currency conversion details for registers handling multiple currencies.
- `payments`: List<[`OmniumZReportPayment`](OmniumZReportPayment.md)>, nullable — Payment methods used for sales transactions during this register period.
- `paymentRefunds`: List<[`OmniumPaymentRefund`](OmniumPaymentRefund.md)>, nullable — Payment methods used for refund transactions during this register period.
- `salesType`: [`OmniumSalesType`](OmniumSalesType.md)
- `practice`: [`OmniumPractice`](OmniumPractice.md)
- `cashManagement`: [`OmniumCashManagement`](OmniumCashManagement.md)
- `norwegianRulesApply`: boolean, nullable — Whether the register followed the Norwegian cash register rules when the report was taken, so it states every line of kassasystemforskrifta § 2-8-2 a–z. Null for reports from a connected POS system.
- `reportLocalTime`: string, nullable — When the report was taken, as the local time of Omnium.Public.Orders.Models.ZreportModels.OmniumZReport.ReportTimeZone without an offset (yyyy-MM-ddTHH:mm:ss): Norwegian time for a register that follows the Norwegian rules, else the store's time zone. Null for reports taken before it was stated.
- `reportTimeZone`: string, nullable — The time zone of Omnium.Public.Orders.Models.ZreportModels.OmniumZReport.ReportLocalTime, e.g. Europe/Oslo.
- `cashSales`: [`OmniumZReportTotal`](OmniumZReportTotal.md)
- `salesReceiptCount`: integer (int32), nullable — The number of sales receipts: the sales less the credit sales, which print a delivery receipt instead. Returns are not counted. Unlike Omnium.Public.Orders.Models.ZreportModels.OmniumZReport.ReceiptCount, which counts the sales and the returns. Null for reports taken before it was counted.
- `drawerOpeningsWithoutSale`: integer (int32), nullable — The number of times the drawer opened without a sale or refund: the openings without a transaction, and the cash put in and taken out. Omnium.Public.Orders.Models.ZreportModels.OmniumZReport.DrawerOpenings counts only the first. Null for reports taken before it was counted.
- `paymentsByOperator`: List<[`OmniumZReportOperatorPayments`](OmniumZReportOperatorPayments.md)>, nullable — The sales payments per operator and payment method. Null for reports taken before they were counted.
- `lineCorrections`: List<[`OmniumZReportCorrection`](OmniumZReportCorrection.md)>, nullable — The lines corrected before a sale was finished, per type: Removed (a line removed) and QuantityReduced (a quantity lowered). The amount is what the corrections took off, so it is negative. Null for reports taken before they were counted.
- `priceInquiries`: List<[`OmniumProductGroupings`](OmniumProductGroupings.md)>, nullable — The price look-ups per product group: their number and the prices looked up. Null for reports taken before they were counted.
- `otherCorrections`: List<[`OmniumZReportCorrection`](OmniumZReportCorrection.md)>, nullable — The other corrections of a line, per type: PriceOverride (a unit price set at the register) and VatChange (a VAT rate set at the register). The amount is how much they changed the lines. Null for reports taken before they were counted.
- `provisionalReceipts`: [`OmniumZReportTotal`](OmniumZReportTotal.md)
- `trainingReceipts`: [`OmniumZReportTotal`](OmniumZReportTotal.md)

**Used directly by endpoints in:**

- [POS | Reports](../endpoints/pos/reports.md)
