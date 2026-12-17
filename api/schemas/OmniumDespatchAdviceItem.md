# OmniumDespatchAdviceItem

An item row of a package: an article and the quantity of it in the package. The item is matched to an order line by
`lineItemId`, by `skuId`, or by its barcodes, and the buyer's line number decides between lines with the same
item. An item that is on no line of the order, but on a product in Omnium, is added as a new order line.

**Fields:**

- `purchaseOrderNumber`: string, nullable — The buyer's order number, when the item is on another purchase order than the one in the header.
- `purchaseOrderId`: string, nullable — Omnium's purchase order ID, when the item is on another purchase order than the one in the header.
- `purchaseOrderLineNumber`: string, nullable — The buyer's line number, matched against the line number of the order lines.
- `lineItemId`: string, nullable — Omnium's order line ID, for a sender that knows it.
- `skuId`: string, nullable — Omnium's SKU ID, for a sender that knows it.
- `gtins`: List<string>, nullable — Every barcode the message has for the item, EAN-13 and UPC-A alike. Leading zeros are ignored.
- `supplierItemId`: string, nullable — The supplier's item number.
- `description`: string, nullable — The description of the item.
- `quantity`: number (decimal) — The quantity of the item in the package.
- `unitOfMeasure`: string, nullable — The unit of measure of the quantity, such as PCE or PR. Another unit than a piece or a pair gives a warning, and the quantity is used as it is.
- `price`: number (decimal), nullable — The price of an item that was not ordered. Without it, the product's cost price is used.
- `batchNumber`: string, nullable — The batch or lot number.
- `bestBeforeDate`: string (date-time), nullable — The best before date.
- `expiryDate`: string (date-time), nullable — The expiry date.
- `serialNumbers`: List<string>, nullable — The serial numbers of the items.
- `properties`: Dictionary<string, string>, nullable — Other data of the item, such as dimensions, customs number and country of origin. Stored as they come in the properties of the order line.
