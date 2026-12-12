# OmniumCustomReport

A report with columns that the tenant defines. Users export it from the lists and report pages it is set up for.

**Fields:**

- `id`: string, nullable — The ID of the report. An export request names the report by this ID.
- `reportType`: string, nullable — What each row of the report is, for example `Order`, `OrderLine`, `Shipment`, `Product` or `Variant`. It sets which fields the columns can show.
- `reportAreas`: List<string>, nullable — The lists and report pages that offer the report, for example `OrderList`, `ProductList` or `ReportOrders`.
- `description`: string, nullable — The text that the menus show under the report name.
- `descriptionTranslateKey`: string, nullable — The translation key of the description. The order reports page shows its translation.
- `reportName`: string, nullable — The name of the report in the menus and the file name of the export. When empty, the menus show the ID.
- `reportNameTranslationKey`: string, nullable — The translation key of the report name. The promotion list shows its translation instead of `ReportName`.
- `optionalData`: List<string>, nullable — More data that the report includes, for the report types that support it: `Shipments`, `Returns` or `Products`.
- `reportProperties`: List<[`OmniumCustomReportProperty`](OmniumCustomReportProperty.md)>, nullable — The columns of the report, in order.
- `roles`: List<string>, nullable — A user needs one of these roles to see the report in the list menus. Empty means all users. Administrators see all reports.
