# Notification Templates

Source: https://docs.omnium.no/docs/configuration/notification-templates

> How to write email and SMS templates for notifications - template kinds, merge tags, repeaters, conditional blocks, JSON for structured data, and the preview.

## Overview

A notification sends an email, an SMS or both when something happens, for example when an order is confirmed or a click and collect shipment is ready for pickup. Its template holds the text, with **merge tags** that Omnium replaces with values from the order, the shipment, the store or the customer when it sends the message.

Notifications and their templates are set up under:

**Configuration → Notifications**

This page is the reference for what a template can contain. For details on orders with more than one shipment, see [Notification Templates for Orders with Several Shipments](notification-templates-several-shipments.md).

## Two kinds of templates

| Kind | What it is | What it supports |
| --- | --- | --- |
| **Designer template** | A template made with the email designer and stored as a template file. It is selected in the notification | All merge tags on this page: the order, customer, shipment and line tags, repeaters, totals, `{#IF:...}` blocks, barcodes and QR codes, and the general merge tags |
| **Plain body** | The email body written as HTML in the notification, the email subject, and the SMS text | The general merge tags, such as `{ORDER_NUMBER}`, `{ORDER_INFO}` and `{PRODUCT_LIST}`, and [conditional text](notification-conditional-text.md) |

Omnium renders a designer template in two passes. The first pass replaces the designer tags, the repeaters and the `{#IF:...}` blocks. The second pass replaces the general merge tags, the same as for a plain body. So a designer template can also use the general merge tags, but a plain body leaves the designer tags as raw text.

The email designer lists the available tags under **Merge tags**, with a sample value for each. Use that list to insert a tag, so that the spelling is correct.

## Designer merge tags

The tags below are the main groups. The email designer shows the complete list.

### Order

| Tags | Value |
| --- | --- |
| `{ORDER_NUMBER}`, `{ORDER_ID}`, `{ORDER_TYPE}`, `{ORDER_STATUS}`, `{ORDER_DATE}`, `{COMPLETED_DATE}` | The order number, id, type, status and dates |
| `{ORDER_CUSTOMER_REFERENCE}`, `{ORDER_CUSTOMER_REQUISITION}`, `{REQUESTED_DATE}` | The reference, requisition and requested delivery date of the customer |
| `{BARCODE_CUSTOM}`, `{QR_ORDER_NUMBER}` | A barcode and a QR code of the order number |
| `{FORM_PROPERTIES:key}` | The value of the order property `key`. Inside an order line or payment repeater it reads the property of the line or payment |
| `{ORDER_LINE_SKUS_JSON}` | The SKUs as a JSON array. See [JSON for structured data](notification-templates.md#json-for-structured-data) |
| `{PRINT_DATE}`, `{TEMPLATE_HTML_CONTENT}` | The print date, and the email content of the notification |

### Totals and discounts

| Tags | Value |
| --- | --- |
| `{ORDERLINES_SUM}`, `{ORDER_LINES_SUM_EX_TAX}`, `{ORDER_LINES_SUM_BEFORE_DISCOUNT}` | The sum of the order lines of the notified shipment, with and without tax, and before discounts |
| `{ORDER_LINES_SUM_ALL_SHIPMENTS}`, `{ORDER_LINES_SUM_ALL_SHIPMENTS_EX_TAX}` | The sum of the order lines of all shipments |
| `{SHIPMENT_LINES_SUM}`, `{SHIPMENT_LINES_SUM_EX_TAX}` | The sum of the order lines of one shipment. Inside `{#SHIPMENT_REPEAT}` it is the repeated shipment |
| `{TOTAL_QUANTITY_TO_DELIVER}`, `{ORDER_LINES_TOTAL_QUANTITY_TO_DELIVER}`, `{TOTAL_QUANTITY_TO_DELIVER_ALL_SHIPMENTS}`, `{SHIPMENT_QUANTITY_TO_DELIVER}` | Item counts for the notified shipment, all shipments and one shipment |
| `{ORDER_TOTAL}`, `{ORDER_NET_TOTAL}`, `{ORDER_CREDITED_AMOUNT}` | The order total with shipping, the total after refunds, and the refunded amount |
| `{TAX}`, `{TAX_BASE}` | The tax total and the total without tax |
| `{DISCOUNT_AMOUNT}`, `{TOTAL_ORDERLINES_DISCOUNT_AMOUNT}`, `{TOTAL_DISCOUNT_AMOUNT}` | The order discount, the order line discounts, and both together. Each has an `_EX_TAX` variant |
| `{TOTAL_DISCOUNT_AMOUNT_ALL_SHIPMENTS}`, `{TOTAL_DISCOUNT_AMOUNT_ALL_SHIPMENTS_EX_TAX}` | The discounts of all shipments, without cancelled lines. Empty when the discount is 0 |
| `{DISCOUNT_NAMES}` | The names of the discounts on the order |

Which shipment a total counts is explained in [Which shipment a tag reads](notification-templates-several-shipments.md#which-shipment-a-tag-reads).

### Customer, store, sales person and payment

| Group | Tags |
| --- | --- |
| Customer | `{CUSTOMER_NAME}`, `{CUSTOMER_ID}`, `{CUSTOMER_NUMBER}`, `{CUSTOMER_TAX_ID}`, `{CUSTOMER_ADDRESSLINE}`, `{CUSTOMER_POSTALCODE}`, `{CUSTOMER_CITY}`, `{CUSTOMER_COUNTRY}`, `{CUSTOMER_PHONE}`, `{CUSTOMER_EMAIL}` |
| Store | `{STORE_NAME}`, `{STORE_PHONENUMBER}`, `{STORE_EMAIL}`, `{STORE_WEBADDRESS}`, `{STORE_ADDRESS}`, `{STORE_ZIP}`, `{STORE_CITY}`, `{ORGANIZATION_NUMBER}`, `{STORE_FOOTER}`, `{STORE_LOGO}` |
| Sales person | `{SALES_PERSON_ID}`, `{SALES_PERSON_NAME}`, `{SALES_PERSON_FIRST_NAME}`, `{SALES_PERSON_LAST_NAME}`, `{SALES_PERSON_EMAIL}`, `{SALES_PERSON_PHONE}` |
| Payment | `{PAYED_AMOUNT}`, `{AUT_AMOUNT}`, `{REST_AMOUNT}`, `{INVOICE_COMMENT}`, `{FIRST_PAYMENT_METHOD_NAME}`, `{FIRST_PAYMENT_STATUS}`, `{FIRST_PAYMENT_TYPE}`, `{FIRST_PAYMENT_PROPERTY:key}` |

`{SALES_PERSON_NAME}` is the sales person name on the order. When the order has none, it is the receipt name of the POS employee, or the first and last name of the web user. It works in designer templates and in plain bodies.

`{FIRST_PAYMENT_PROPERTY:key}` reads a property of the first payment, for example a payment method name that the payment provider reports. Inside the payment repeater, `{FORM_PROPERTIES:key}` reads the property of each payment.

### Shipment

| Group | Tags |
| --- | --- |
| Shipment | `{SHIPPING_METHOD}`, `{SHIPMENT_ID}`, `{SHIPMENT_ORDER_STATUS}`, `{SHIPMENT_TRACKING_CODE}`, `{SHIPMENT_TRACKING_LINK}`, `{SHIPMENT_COST}`, `{SHIPMENT_COST_EX_TAX}`, `{SHIPMENT_DISCOUNT}` |
| Expected dates | `{SHIPMENT_EXPECTED_SHIPMENT_DATE}`, `{SHIPMENT_EXPECTED_DELIVERY_DATE}` |
| Week numbers | `{SHIPMENT_EXPECTED_SHIPMENT_WEEK}`, `{SHIPMENT_EXPECTED_SHIPMENT_WEEK_YEAR}`, `{SHIPMENT_EXPECTED_DELIVERY_WEEK}`, `{SHIPMENT_EXPECTED_DELIVERY_WEEK_YEAR}` |
| Delivery address | `{DELIVERY_NAME}`, `{DELIVERY_ADDRESSLINE}`, `{DELIVERY_POSTALCODE}`, `{DELIVERY_CITY}`, `{DELIVERY_COUNTRY}`, `{DELIVERY_PHONE}`, `{DELIVERY_EMAIL}` and the other `DELIVERY_` tags |
| Sender warehouse | `{SENDER_WAREHOUSE_NAME}`, `{SENDER_WAREHOUSE_PHONE}`, `{SENDER_WAREHOUSE_EMAIL}` and the address tags `SENDER_WAREHOUSE_ADDRESS_...` and `SENDER_WAREHOUSE_SHIPPING_...` |
| Pickup store | `{PICKUP_WAREHOUSE_NAME}`, `{PICKUP_WAREHOUSE_PHONE}`, `{PICKUP_WAREHOUSE_EMAIL}` and the address tags `PICKUP_WAREHOUSE_ADDRESS_...` |
| Pickup point | `{PICKUP_POINT_ID}`, `{PICKUP_POINT_NAME}` and the address tags `PICKUP_POINT_ADDRESS_...` |

The week tags write only the ISO 8601 week number, for example `51`, so that the template adds the word for "week" in its own language. Omnium calculates the week in the time zone of the tenant. The tags are empty when the date is empty.

### Order lines

These tags work inside an order line repeater.

| Group | Tags |
| --- | --- |
| Product | `{LINEITEM_CODE}`, `{LINEITEM_NAME}`, `{LINEITEM_COLOR}`, `{LINEITEM_SIZE}`, `{LINEITEM_EAN}`, `{LINEITEM_BRAND}`, `{LINEITEM_UNIT}`, `{LINEITEM_IMAGE}`, `{LINEITEM_IMAGE_RAW}`, `{LINEITEM_COMMENT}`, `{LINEITEM_SERIAL_NUMBER}` |
| Quantities | `{LINEITEM_QUANTITY}`, `{LINEITEM_QUANTITY_TO_DELIVER}`, `{LINEITEM_DELIVERED_QUANTITY}`, `{LINEITEM_REMAINING_QUANTITY}`, `{CANCELLED_QTY}`, `{RETURNED_QTY}` |
| Prices | `{LINEITEM_UNITPRICE}`, `{LINEITEM_UNITPRICE_EX_TAX}`, `{LINEITEM_TOTAL}`, `{LINEITEM_TOTAL_EX_TAX}`, `{LINEITEM_TOTAL_BEFORE_DISCOUNT}`, `{LINEITEM_TAX_TOTAL}`, `{LINEITEM_TAX_RATE}` |
| Discounts | `{LINEITEM_DISCOUNT}`, `{LINEITEM_DISCOUNT_PERCENTAGE}`, `{LINEITEM_TOTAL_DISCOUNT}`, `{LINEITEM_TOTAL_DISCOUNT_PERCENTAGE}` |
| Delivery | `{LINEITEM_EXPECTED_DELIVERY_DATE}`, `{LINEITEM_EXPECTED_DELIVERY_WEEK}`, `{LINEITEM_EXPECTED_DELIVERY_WEEK_YEAR}`, `{LINEITEM_EXPECTED_DELIVERY_TO_WEEK}`, `{LINEITEM_EXPECTED_DELIVERY_TO_WEEK_YEAR}` |
| Returns | `{LINEITEM_RETURN_REASON}`, `{LINEITEM_RETURN_DATE}` |
| Properties | `{FORM_PROPERTIES:key}` reads the property `key` of the line |

*   `{LINEITEM_REMAINING_QUANTITY}` is the quantity minus the cancelled and the delivered quantity, never below 0. See [Show the remaining quantity](notification-templates.md#show-the-remaining-quantity).
*   When a line has a delivery window (an expected delivery date and a later end date), `{LINEITEM_EXPECTED_DELIVERY_DATE}` writes "start - end". The `_TO_WEEK` tags write the week of the end date, and are empty when the line has no later end date.

### Show the remaining quantity

Use `{LINEITEM_REMAINING_QUANTITY}` to print what is still to be delivered on a line, for example on a packing slip for a partly delivered order. It works in order templates and in purchase order templates, inside an order line repeater.

| Tag | Value | Example |
| --- | --- | --- |
| `{LINEITEM_QUANTITY}` | The ordered quantity | 10 |
| `{CANCELLED_QTY}` | The cancelled quantity | 2 |
| `{LINEITEM_QUANTITY_TO_DELIVER}` | The ordered quantity minus the cancelled quantity. Deliveries do not change it | 8 |
| `{LINEITEM_DELIVERED_QUANTITY}` | The delivered quantity. On a purchase order, the received quantity | 5 |
| `{LINEITEM_REMAINING_QUANTITY}` | The ordered quantity minus the cancelled and the delivered quantity | 3 |

```json
{#ORDER_LINE_EX_CANCELLED_REPEAT}
  <p>{LINEITEM_NAME}: {LINEITEM_DELIVERED_QUANTITY} of {LINEITEM_QUANTITY_TO_DELIVER} delivered, {LINEITEM_REMAINING_QUANTITY} remaining</p>
{/ORDER_LINE_EX_CANCELLED_REPEAT}
```

*   The value is 0 when the line is fully delivered, and also when more than the quantity to deliver is delivered.
*   Returned items are not part of the calculation.
*   When the template is for one shipment, the value is for the line in that shipment. It is 0 after the shipment is shipped.

In the email designer, the tag is called **Remaining quantity (quantity - cancelled - delivered)**.

### Barcodes and QR codes from any field

`{BARCODE:Path}` and `{QR:Path}` write a barcode or a QR code of the value at `Path` in the order model, for example `{BARCODE:OrderNumber}` or `{QR:Properties.pickupCode}`. `{QR:Static.text}` writes a QR code of the text after `Static.`. The tag is empty when the value is empty.

## Repeaters

A repeater writes its content one time for each item. It starts with `{#NAME}` and ends with `{/NAME}`.

| Repeater | Repeats for |
| --- | --- |
| `{#ORDER_LINE_REPEAT}` | Each order line, cancelled lines included |
| `{#ORDER_LINE_EX_CANCELLED_REPEAT}` | Each order line that is not fully cancelled |
| `{#ORDER_LINE_WITHOUT_COMPONENTS_REPEAT}` | Each order line, without the components of a package |
| `{#SHIPMENT_REPEAT}` | Each shipment. `{SHIPMENT_SEQUENCE_NUMBER}` is 1, 2, 3 and so on |
| `{#PAYMENT_REPEAT}` | Each payment transaction: `{TRANSACTION_ID}`, `{PAYMENT_METHOD_NAME}`, `{PAYMENT_AMOUNT}`, `{PAYMENT_CREATED_DATE}`, `{PAYMENT_TRANSACTION_TYPE}`, `{PAYMENT_TYPE}` |
| `{#DISCOUNT_REPEAT}` | Each discount: `{DISCOUNT_ITEM_NAME}`, `{DISCOUNT_ITEM_CODE}`, `{DISCOUNT_ITEM_AMOUNT}`, `{DISCOUNT_ITEM_AMOUNT_EX_TAX}` |
| `{#TAX_GROUP_REPEAT}` | Each tax rate: `{TAX_GROUP_PERCENTAGE}`, `{TAX_GROUP_TOTAL}` |

*   An order line repeater inside `{#SHIPMENT_REPEAT}` writes the lines of the repeated shipment.
*   A template can use the same repeater more than once, for example one order line list in the email and one in a script block. Each block repeats on its own.

```json
{#ORDER_LINE_EX_CANCELLED_REPEAT}
  <p>{LINEITEM_QUANTITY_TO_DELIVER} x {LINEITEM_NAME} - {LINEITEM_TOTAL}</p>
{/ORDER_LINE_EX_CANCELLED_REPEAT}
```

## Conditional blocks

A conditional block in a designer template shows its content only when a condition is met:

```json
{#IF:CustomerReference}<p>Your reference: {ORDER_CUSTOMER_REFERENCE}</p>{/#IF:CustomerReference}
```

| Condition | It is met when |
| --- | --- |
| `{#IF:Path}` | The value is not empty: a text that is not blank, a number that is not 0, yes (`true`), or a list with at least 1 item. No (`false`) and 0 hide the block |
| `{#IF:Path=A|B}` | The value is A or B. Upper and lower case do not matter |
| `{#IF:Path!=A|B}` | The value is not A or B, also when it is empty or the path does not exist |

*   `{#ELSE}` splits a block: the part before it shows when the condition is met, the part after it when it is not.
*   The closing tag repeats the condition exactly, for example `{/#IF:OrderType=Online}`.
*   The path names properties of the Omnium order model, as in the API. `Properties.<key>` reads an order property. Inside an order line repeater, the path reads the order line.
*   A path can go through a list. `{#IF:OrderForm.Discounts.DiscountAmount}` is met when at least 1 discount has an amount that is not 0.
*   `Shipment.<field>` and `IsNotifiedShipment` read a shipment. See [Conditional blocks](notification-templates-several-shipments.md#conditional-blocks) for the shipment rules and examples.

For a condition in a plain body or an SMS, use [conditional text](notification-conditional-text.md) instead.

### Show content for specific brands

Inside an order line repeater, the path `Brand` reads the brand of each order line. Use it to show content only on the lines of some brands, with `{#ELSE}` for the lines of all other brands:

```json
{#ORDER_LINE_EX_CANCELLED_REPEAT}
  <p>{LINEITEM_QUANTITY_TO_DELIVER} x {LINEITEM_NAME}</p>
  {#IF:Brand=Northwind|Alpine Gear}
    <p>This product has a 5-year brand warranty.</p>
  {#ELSE}
    <p>This product has a 2-year warranty.</p>
  {/#IF:Brand=Northwind|Alpine Gear}
{/ORDER_LINE_EX_CANCELLED_REPEAT}
```

| Brand of the order line | Text on the line |
| --- | --- |
| `Northwind` or `Alpine Gear` | The 5-year warranty |
| Another brand | The 2-year warranty |
| No brand | The 2-year warranty |

*   Separate the brands with `|`. Write each brand name in full, because a part of a name does not match.
*   Leave out `{#ELSE}` to show nothing on the lines of other brands.
*   To show a text once in the message, put the block outside the order line repeater and read the brand through the list of lines. `{#IF:OrderForm.LineItems.Brand=Northwind}` is met when at least 1 line on the order has the brand. `{#IF:Shipment.LineItems.Brand=Northwind}` checks only the lines of the shipment.

To add the tags in the email designer:

1.  Select **Advanced** in the designer.
2.  Under **Conditional blocks**, add the condition without the braces and `#IF:`, for example `Brand=Northwind|Alpine Gear`.
3.  Insert the **OPEN** tag before the content and the **CLOSE** tag after it. You find them under **Conditional blocks** in the merge tags.
4.  For an else part, type `{#ELSE}` between the two tags. It is not in the list of merge tags.

`{#ELSE}`, `!=` and paths through a list, such as `OrderForm.LineItems.Brand`, are available from release 2026-43.

## JSON for structured data

A designer template can write a JSON block, for example the structured data of a review invitation in a `<script type="application/ld+json">` block. A repeater writes the same text for each item, so the comma between the items needs a special tag:

| Tag | Value |
| --- | --- |
| `{REPEAT_SEPARATOR}` | A comma between the items of the repeater it is in, and nothing after the last item. It works in the order line, payment and discount repeaters |
| `{SHIPMENT_REPEAT_SEPARATOR}` | A comma between the shipments of `{#SHIPMENT_REPEAT}`, for an array of shipments |
| `{ORDER_LINE_SKUS_JSON}` | The SKUs of the order lines as a complete JSON array, without fully cancelled lines and lines without a SKU, each SKU 1 time |

```
<script type="application/ld+json">
{
  "orderNumber": "{ORDER_NUMBER}",
  "products": [
    {#ORDER_LINE_EX_CANCELLED_REPEAT}
    { "sku": "{LINEITEM_CODE}", "name": "{LINEITEM_NAME}" }{REPEAT_SEPARATOR}
    {/ORDER_LINE_EX_CANCELLED_REPEAT}
  ]
}
</script>
```

*   In a repeater that contains `{REPEAT_SEPARATOR}`, Omnium JSON-escapes the text values, so a quote in a product name does not break the JSON. The separator can stand after or before the item.
*   `{ORDER_LINE_SKUS_JSON}` reads the lines of the notified shipment, or all lines when there is no notified shipment. Inside `{#SHIPMENT_REPEAT}` it reads the lines of the repeated shipment.
*   Inside `{#SHIPMENT_REPEAT}`, the lines of all shipments form 1 array when the shipment block holds only the order line repeater. When the shipment block holds more, each shipment writes its own array of lines.

## General merge tags

These tags work in plain bodies, subjects and SMS texts, and also in designer templates. The tags that a notification type offers are listed next to the template in the notification.

| Tags | Value |
| --- | --- |
| `{ORDER_INFO}`, `{ORDER_INFO_EX_TAX}`, `{ORDER_INFO_WITH_SHIPMENT_INFO}` | A table of the order lines and totals |
| `{ORDER_INFO_WITH_IMAGES}` | The `{ORDER_INFO}` table with a product image on each line. It is offered on the generic order notification and the click and collect notifications |
| `{PRODUCT_LIST}`, `{CANCELLED_PRODUCT_LIST}`, `{READY_FOR_PICKUP_PRODUCT_LIST}` | Lists of the order lines |
| `{SMS_ORDER_INFO_SIMPLE}`, `{SMS_ORDER_INFO_EXTENDED}` | The order lines as SMS text |
| `{ORDER_PROPERTY:key}` | The value of the order property `key` |
| `{ORDER_EXTERNAL_IDS}`, `{ORDER_EXTERNAL_ID:PROVIDER}` | The external ids of the order, or the id of one provider |
| `{SHIPMENT_EXTERNAL_IDS}`, `{SHIPMENT_EXTERNAL_ID_PROVIDERS}`, `{SHIPMENT_EXTERNAL_IDS_WITH_PROVIDER}`, `{SHIPMENT_EXTERNAL_ID:PROVIDER}` | The external ids of the shipment. Without a notified shipment: the ids of all shipments |
| `{SHIPMENT_RETURN_LABEL_LINK}`, `{SHIPMENT_RETURN_QR_CODE}` | The return label link, and the QR code of a return booking. The QR code is an image in an email and a link in an SMS |
| `{CUSTOMER_PICKUP_DATE}`, `{PICK_LIMIT}`, `{PICKUP_CODE}` | The pickup date, the pickup deadline and the pickup code. The dates show in the time zone of the pickup store |
| `{SALES_PERSON_NAME}` | The sales person name, the same as in designer templates |
| `{NOTIFICATION_NAME}`, `{NOTIFICATION_NAME_SLUG}` | The name of the notification. It also works in the header and the footer of the email framework |
| `{CONDITIONAL_TEXT_START:Key:Value}` | Starts a [conditional text](notification-conditional-text.md) block |

## Notification types with their own templates

Besides the order notifications, these types have their own template and tags:

| Type | Sent when | Notes |
| --- | --- | --- |
| **Product alert - created** | A customer signs up for a product alert | The same tags as Product alert - in stock. With the tenant setting `IgnoreDuplicateSignUps` on, a new sign-up for a customer, SKU and store that already has an active alert creates no alert and no notification |
| **Digital receipt** (POS) | The cashier sends the sales receipt by email or SMS from the In-Store App | `{RECEIPT}` places the receipt. Without the tag, the receipt goes at the end of the body |
| **Digital return receipt** (POS) | The cashier sends a return receipt | The same tags as the digital receipt. Without a matching return receipt notification, the digital receipt notification is used |
| **Signed project** | A user sends a copy of a signed project PDF | `{SIGNATURE_SIGNED_BY}`, `{SIGNATURE_SIGNER_EMAIL}`, `{SIGNATURE_SIGNED_AT}`, `{SIGNATURE_IMAGE}` and `{PROJECT_CONTACT_PERSONS_EMAIL}` |

## Preview and test

*   The template editor previews a template on an order that you choose. For a template that is sent per shipment, the preview uses the first shipment that has a status of the status filter.
*   The SMS preview shows the text also when the order has no phone number. A test SMS needs a phone number.
*   When no template container is set in the tenant settings, the template picker uses the container `emailtemplate`.
*   A template saved in the email designer, or uploaded or deleted in the file manager, takes effect on all servers at once. A template file changed directly in blob storage can take up to 24 hours.

Test a template on a real order before you turn the notification on: one with more than one shipment, one with a cancelled line and one with a discount. A misspelt tag stays in the message as raw text, and a misspelt `{#IF:...}` path hides the block.

## Related pages

*   [Notification Templates for Orders with Several Shipments](notification-templates-several-shipments.md)
*   [Conditional Text in Notifications](notification-conditional-text.md)
*   [Email Client Settings](email-client-settings.md)
*   [SMS Client Settings](sms-client-settings.md)
*   [Process Notifications](scheduled-tasks/notifications/notification.md)
