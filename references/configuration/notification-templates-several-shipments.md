# Notification Templates for Orders with Several Shipments

Source: https://docs.omnium.no/docs/configuration/notification-templates-several-shipments

> How tags, repeaters and conditional blocks behave in an email template when the order has more than one shipment, with examples.

## Overview

An order can have more than one shipment, for example one click and collect shipment and one home delivery. A notification template must then decide which shipment it talks about: the shipment the notification is sent for, or all shipments of the order.

For the full list of tags, repeaters and conditions, see [Notification Templates](notification-templates.md). This page explains which shipment each kind of tag reads, how to list every shipment, how to show totals for the whole order, and how to show or hide parts of the template per shipment. The [examples](notification-templates-several-shipments.md#examples) at the end are complete blocks that you can copy into a template.

Templates are edited under:

**Configuration → Notifications**

The shipment repeater, the order line repeaters, the line totals and the `{#IF:...}` blocks on this page work in templates made with the email designer (a template file). A notification whose email body is plain HTML, or an SMS, gets only the general merge tags, such as `{ORDER_NUMBER}`. For a condition in a plain email body or an SMS, use [conditional text](notification-conditional-text.md).

## A notification for one shipment or for the whole order

Omnium renders a template either for one shipment or for the whole order:

| Template setting | When it is sent | It is rendered for |
| --- | --- | --- |
| **Send for partial shipments** | When a shipment gets a status of the status filter, for example the click and collect shipment goes to Ready for pickup | That shipment |
| **Send one notification for each shipment that matches the filters** | For each shipment that matches the filters, one message per shipment | Each matching shipment |
| Neither | When the order, or every shipment, has a status of the status filter | The shipment the workflow ran for, else the whole order |

This page calls the shipment the notification is rendered for the **notified shipment**. When a notification is rendered for the whole order, there is no notified shipment.

The preview in the template editor uses the same rule. For a template that is sent per shipment, it renders for the first shipment of the preview order that has a status of the status filter, else for the first shipment.

## Which shipment a tag reads

| Tag | Inside `{#SHIPMENT_REPEAT}` | Outside `{#SHIPMENT_REPEAT}` |
| --- | --- | --- |
| Shipment tags: `{SHIPPING_METHOD}`, `{SHIPMENT_ID}`, `{SHIPMENT_ORDER_STATUS}`, `{SHIPMENT_COST}`, `{SHIPMENT_TRACKING_LINK}`, `{SHIPMENT_PICKUP_WAREHOUSE_NAME}`, `{PICKUP_WAREHOUSE_NAME}`, `{DELIVERY_ADDRESSLINE}` and the other `DELIVERY_` tags | The repeated shipment | The notified shipment. For the whole order: the first shipment. `{SHIPMENT_COST}` is then the shipping cost of all shipments |
| Order line repeaters: `{#ORDER_LINE_REPEAT}`, `{#ORDER_LINE_EX_CANCELLED_REPEAT}` | The lines of the repeated shipment. A shipment with no lines: all lines | The lines of the notified shipment. For the whole order: all lines |
| Line totals: `{ORDERLINES_SUM}`, `{ORDER_LINES_SUM_EX_TAX}`, `{ORDER_LINES_SUM_BEFORE_DISCOUNT}`, `{TOTAL_QUANTITY_TO_DELIVER}`, `{TOTAL_DISCOUNT_AMOUNT}`, `{TOTAL_ORDERLINES_DISCOUNT_AMOUNT}` | The lines of the notified shipment, not of the repeated shipment | The lines of the notified shipment. For the whole order: all lines |
| Shipment totals: `{SHIPMENT_LINES_SUM}`, `{SHIPMENT_LINES_SUM_EX_TAX}`, `{SHIPMENT_QUANTITY_TO_DELIVER}` | The lines of the repeated shipment. A shipment with no lines: all lines | The lines of the notified shipment. For the whole order: all lines |
| Totals for the whole order: `{ORDER_LINES_SUM_ALL_SHIPMENTS}`, `{ORDER_LINES_SUM_ALL_SHIPMENTS_EX_TAX}`, `{TOTAL_DISCOUNT_AMOUNT_ALL_SHIPMENTS}`, `{TOTAL_DISCOUNT_AMOUNT_ALL_SHIPMENTS_EX_TAX}`, `{TOTAL_QUANTITY_TO_DELIVER_ALL_SHIPMENTS}` | The order lines that are in a shipment. An order without shipment lines: all lines | The order lines that are in a shipment. An order without shipment lines: all lines |
| Order totals: `{ORDER_TOTAL}`, `{ORDER_NET_TOTAL}`, `{TAX}` | The whole order, with shipping | The whole order, with shipping |

A template that lists every shipment with `{#SHIPMENT_REPEAT}` but shows `{ORDERLINES_SUM}` as the subtotal gives a subtotal that does not match the list: the list has the lines of all shipments, the subtotal only the lines of the notified shipment. Use `{ORDER_LINES_SUM_ALL_SHIPMENTS}` for a subtotal under a list of all shipments.

## List every shipment

`{#SHIPMENT_REPEAT}...{/SHIPMENT_REPEAT}` writes its content one time for each shipment of the order, in the order of the shipments. Inside it, the shipment tags and the order line repeaters read the repeated shipment. `{SHIPMENT_SEQUENCE_NUMBER}` is 1 for the first shipment, 2 for the second and so on.

```json
{#SHIPMENT_REPEAT}
  <h3>{SHIPPING_METHOD} {SHIPMENT_PICKUP_WAREHOUSE_NAME}</h3>
  {#ORDER_LINE_EX_CANCELLED_REPEAT}
    <p>{LINEITEM_QUANTITY_TO_DELIVER} x {LINEITEM_NAME} - {LINEITEM_TOTAL}</p>
  {/ORDER_LINE_EX_CANCELLED_REPEAT}
  <p>Subtotal ({SHIPMENT_QUANTITY_TO_DELIVER} items): {SHIPMENT_LINES_SUM}</p>
  <p>Shipping: {SHIPMENT_COST}</p>
{/SHIPMENT_REPEAT}
```

`{#ORDER_LINE_EX_CANCELLED_REPEAT}` leaves out cancelled lines. `{#ORDER_LINE_REPEAT}` writes them too.

## Conditional blocks

A conditional block shows its content only when a condition is met:

```json
{#IF:CustomerReference}<p>Your reference: {ORDER_CUSTOMER_REFERENCE}</p>{/#IF:CustomerReference}
```

*   `{#IF:Path}` is met when the value is not empty: a text that is not blank, a number that is not 0, yes (`true`), or a list with at least 1 item.
*   `{#IF:Path=A|B}` is met when the value is A or B. Upper and lower case do not matter.
*   `{#IF:Path!=A|B}` is met when the value is not A or B, also when the value is empty or the path does not exist.
*   `{#ELSE}` inside a block splits it: the part before `{#ELSE}` shows when the condition is met, the part after it when it is not. For example `{#IF:Shipment.PickUpWarehouseCode}Pick up in store{#ELSE}Home delivery{/#IF:Shipment.PickUpWarehouseCode}`.
*   The closing tag repeats the condition exactly: `{#IF:OrderType=Online}...{/#IF:OrderType=Online}`.
*   Blocks can be nested, but a block cannot hold a block with the same condition.
*   The path names properties of the Omnium order model, as in the API, for example `CustomerReference`, `OrderType`, `OrderForm.Discounts` or `Properties.giftWrap`. `Properties.<key>` reads the value of an order property.
*   A path can go through a list. `{#IF:OrderForm.Discounts.DiscountAmount}` is met when at least 1 discount has an amount that is not 0. `{#IF:Path=A|B}` through a list is met when at least 1 item has the value A or B, also when that value is 0 or `false`. `{#IF:Path!=A|B}` through a list is met when no item has the value A or B. A property of the list itself is read on the list: `{#IF:OrderForm.Shipments.Count=1}` is met for an order with 1 shipment.

What a path reads depends on where the block is:

| Where the block is | The path reads |
| --- | --- |
| Inside an order line repeater | The order line, for example `{#IF:Color}` or `{#IF:LineItemDiscountAmount}` |
| A path that starts with `Shipment.`, inside `{#SHIPMENT_REPEAT}` | The repeated shipment, for example `{#IF:Shipment.PickUpWarehouseCode}` |
| A path that starts with `Shipment.`, outside `{#SHIPMENT_REPEAT}` | The notified shipment. For the whole order: the first shipment |
| `{#IF:IsNotifiedShipment}`, inside `{#SHIPMENT_REPEAT}` | Yes for the notified shipment, no for the other shipments. For the whole order: yes for every shipment |
| Anywhere else | The order |

A `Shipment.` path can name any field of the shipment in the API model, also fields of nested objects and lists. Useful shipment paths:

| Path | Value |
| --- | --- |
| `Shipment.OrderStatus` | The status of the shipment, for example `ReadyForPickup` or `Shipped` |
| `Shipment.ShippingMethodId` | The id of the shipping method. Use the id rather than the name: the name is display text that can differ between markets |
| `Shipment.ShippingMethodName` | The name of the shipping method |
| `Shipment.WarehouseCode` | The warehouse or store that ships the shipment |
| `Shipment.Address.CountryCode` | The country of the delivery address |
| `Shipment.PickUpPointInformation` | Met when the shipment goes to a pickup point |
| `Shipment.Properties.<key>` | The value of a shipment property |
| `Shipment.LineItems.Code` | The SKUs of the lines, for example `{#IF:Shipment.LineItems.Code=207924}` |
| `Shipment.PickUpWarehouseCode` | The pickup store. Empty when the shipment is not picked up in a store |
| `Shipment.ShippingTotal` | The shipping cost after the shipping discount |
| `Shipment.ShipmentTrackingNumber` | The tracking number. Empty until the shipment is booked |
| `Shipment.LineItems.CanceledQuantity` | Met when at least 1 line of the shipment is cancelled |

`{#IF:IsNotifiedShipment=false}` is met for the shipments that the notification is not sent for.

`Shipment.` paths, `IsNotifiedShipment`, `!=`, `{#ELSE}`, paths through a list and the shipment and all-shipments totals are available from release 2026-43.

## Examples

### Ready for pickup: the ready shipment first, the rest after

The click and collect shipment is ready, the home delivery is not. The e-mail shows the ready shipment under one heading and the other shipments under another:

```
<h2>Ready for pickup</h2>
{#SHIPMENT_REPEAT}{#IF:IsNotifiedShipment}
  <p>Pick up your order at {SHIPMENT_PICKUP_WAREHOUSE_NAME}.</p>
  {#ORDER_LINE_EX_CANCELLED_REPEAT}
    <p>{LINEITEM_QUANTITY_TO_DELIVER} x {LINEITEM_NAME} - {LINEITEM_TOTAL}</p>
  {/ORDER_LINE_EX_CANCELLED_REPEAT}
{/#IF:IsNotifiedShipment}{/SHIPMENT_REPEAT}

{#SHIPMENT_REPEAT}{#IF:IsNotifiedShipment=false}
  <h3>Also in this order: {SHIPPING_METHOD} - {SHIPMENT_ORDER_STATUS}</h3>
  {#ORDER_LINE_EX_CANCELLED_REPEAT}
    <p>{LINEITEM_QUANTITY_TO_DELIVER} x {LINEITEM_NAME} - {LINEITEM_TOTAL}</p>
  {/ORDER_LINE_EX_CANCELLED_REPEAT}
{/#IF:IsNotifiedShipment=false}{/SHIPMENT_REPEAT}
```

The heading of the other shipments is inside their block, so an order with only 1 shipment shows no empty "Also in this order" section.

### Different text for pickup and home delivery

```json
{#SHIPMENT_REPEAT}
  {#IF:Shipment.PickUpWarehouseCode}
    <p>Pick up at {SHIPMENT_PICKUP_WAREHOUSE_NAME}</p>
  {#ELSE}
    <p>Delivered to {DELIVERY_ADDRESSLINE}, {DELIVERY_POSTALCODE} {DELIVERY_CITY}</p>
  {/#IF:Shipment.PickUpWarehouseCode}
  {#IF:Shipment.ShipmentTrackingNumber}<p><a href="{SHIPMENT_TRACKING_LINK}">Track your parcel</a></p>{/#IF:Shipment.ShipmentTrackingNumber}
{/SHIPMENT_REPEAT}
```

### Text for every shipping method except one

```json
{#SHIPMENT_REPEAT}{#IF:Shipment.ShippingMethodId!=home-delivery}
  <p>Bring your order confirmation when you pick up.</p>
{/#IF:Shipment.ShippingMethodId!=home-delivery}{/SHIPMENT_REPEAT}
```

Replace `home-delivery` with the id of your shipping method.

### A shipping row only for shipments that cost something

```json
{#SHIPMENT_REPEAT}{#IF:Shipment.ShippingTotal}
  <p>{SHIPPING_METHOD}: {SHIPMENT_COST}</p>
{/#IF:Shipment.ShippingTotal}{/SHIPMENT_REPEAT}
```

### Totals for the whole order

The list shows every shipment, so the subtotal and the discount must count every shipment too. `{ORDER_TOTAL}` is the order total with shipping.

```
<p>Subtotal ({TOTAL_QUANTITY_TO_DELIVER_ALL_SHIPMENTS} items): {ORDER_LINES_SUM_ALL_SHIPMENTS}</p>
{#IF:OrderForm.Discounts.DiscountAmount}
  <p>Discount: -{TOTAL_DISCOUNT_AMOUNT_ALL_SHIPMENTS}</p>
{/#IF:OrderForm.Discounts.DiscountAmount}
<p>Total: {ORDER_TOTAL}</p>
```

### Hide the discount row when the discounted line is cancelled

A cancelled line keeps its discount on the order, with the amount 0. `{#IF:OrderForm.Discounts}` is met by any discount on the order, so it still shows the row, and `{TOTAL_DISCOUNT_AMOUNT}` is then empty. Check the amounts instead:

```json
{#IF:OrderForm.Discounts.DiscountAmount}<p>Discount: -{TOTAL_DISCOUNT_AMOUNT_ALL_SHIPMENTS}</p>{/#IF:OrderForm.Discounts.DiscountAmount}
```

## Pitfalls

*   **The order line totals are not per shipment inside the repeater.** `{ORDERLINES_SUM}` and the other order line totals inside `{#SHIPMENT_REPEAT}` show the total of the notified shipment for every repeated shipment. Use `{SHIPMENT_LINES_SUM}` and `{SHIPMENT_QUANTITY_TO_DELIVER}` there.
*   **`!=` is met for a path that does not exist.** A misspelt path in `{#IF:Path!=A}` always shows the block.
*   **`Shipment.` paths do not work inside an order line repeater outside `{#SHIPMENT_REPEAT}`.** There a block inside an order line repeater reads the order line. Put the shipment condition around the line repeater instead.
*   **A path that does not exist hides the block.** A misspelt path, or an order path inside an order line repeater, is never met. Check the spelling against the API model.
*   **Empty totals.** `{TOTAL_DISCOUNT_AMOUNT}` and `{TOTAL_DISCOUNT_AMOUNT_ALL_SHIPMENTS}` are empty when the discount is 0. Wrap the row in a condition so that no lone "-" shows.
*   **Test on a real order.** The template editor previews a template on an order you choose. Pick an order with more than one shipment, and one with a cancelled line.

## Related pages

*   [Notification Templates](notification-templates.md)
*   [Conditional Text in Notifications](notification-conditional-text.md)
*   [Email Client Settings](email-client-settings.md)
