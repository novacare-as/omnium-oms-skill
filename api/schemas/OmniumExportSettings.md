# OmniumExportSettings

Settings for the export of orders and for order reports.

**Fields:**

- `isTotalExDiscountAmountExported`: boolean — When true, the Excel export of selected orders has a column with the order total before discounts.
- `isTotalExReturnAmountExported`: boolean — When true, the Excel export of selected orders has a column with the order total minus the returned amount.
- `isReturnAmountExDiscountExported`: boolean — When true, the Excel export of selected orders has a column with the returned amount before discounts.
- `additionalReportProperties`: List<[`OmniumPropertyItem`](OmniumPropertyItem.md)>, nullable — Order properties or order line properties that Omnium adds as columns at the end of the export of selected orders, the order report with statuses and the payment report. For order lines, the values on the order are joined with \|\|.
