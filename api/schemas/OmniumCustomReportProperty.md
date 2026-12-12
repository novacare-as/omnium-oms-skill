# OmniumCustomReportProperty

A column of a custom report.

**Fields:**

- `property`: string, nullable — The field that the column shows, as a path that starts with the model, for example `Order.OrderNumber` or `OrderLine.Properties.Color`. For the `Formula` data type, a spreadsheet formula, where `[i]` is the row number.
- `dataType`: string, nullable — How the export writes the value: `String`, `Number`, `Date` or `Formula`.
- `dataFormat`: string, nullable — For the `Date` data type, the ID of the time zone that dates are shown in, for example `W. Europe Standard Time`. Empty or an unknown ID means Central European Standard Time.
- `name`: string, nullable — The column header.
- `width`: integer (int32), nullable — The width of the column in Excel exports. Empty means 35.
- `translationKey`: string, nullable — The translation key of the column header. Excel exports show its translation instead of `Name` when there is one.
- `prefix`: string, nullable — Text that the export puts before the value in each row.
