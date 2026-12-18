# Conditional Text in Notifications

Source: https://docs.omnium.no/docs/configuration/notification-conditional-text

> Show or hide parts of an order email or SMS template based on an order property or on the order lines in the shipment.

## Overview

You can show a part of an order notification only when a condition is met. Put the part between a start tag and an end tag in the email or SMS template of the notification. Omnium checks the condition when it sends the notification. When the condition is met, Omnium removes the tags and keeps the text. When it is not met, Omnium removes the tags and the text.

You edit the templates under **Configuration → Notifications**. Conditional text works in all notifications that Omnium sends for an order, such as order confirmations, shipping updates and click and collect pickup messages.

## Write a conditional block

A block starts with `{CONDITIONAL_TEXT_START:Key:Value}` and ends with `{CONDITIONAL_TEXT_END:Key}`. The end tag must use the same key as the start tag.

| Start tag | The text shows when |
| --- | --- |
| `{CONDITIONAL_TEXT_START:Key:Value}` | The property `Key` has the value `Value` |
| `{CONDITIONAL_TEXT_START:Key}` | The property `Key` has a value, whatever the value is |
| `{CONDITIONAL_TEXT_START:Key:}` | The property `Key` has no value, or is not on the order |

Keys and values are not case-sensitive, and Omnium ignores spaces before and after a value.

## Conditions on an order property

A key without a prefix reads a custom property of the order. This template shows the locker PIN only for orders delivered to a parcel locker:

```
Your order is ready. {CONDITIONAL_TEXT_START:isLocker:true}Your PIN: {ORDER_PROPERTY:lockerPin}{CONDITIONAL_TEXT_END:isLocker}
```

Omnium evaluates the blocks before it replaces `{ORDER_PROPERTY:...}` placeholders, so an `{ORDER_PROPERTY:...}` placeholder in a hidden block is removed with the block.

## Conditions on the order lines in the shipment

A key with the prefix `OrderLines.` reads a custom property of the order lines, for example `{CONDITIONAL_TEXT_START:OrderLines.pickupDepartment:Kitchen}`.

*   When the notification is sent for a shipment, Omnium reads the lines of that shipment only. A line in another shipment of the order does not count. When the notification is not sent for a shipment, Omnium reads all lines of the order.
*   A block with a value shows once when one or more lines have that value, also when several lines have it.
*   A block with an empty value, `{CONDITIONAL_TEXT_START:OrderLines.Key:}`, shows only when no line has a value. Use it for a default text.
*   A line with quantity 0 does not count.

### Example: tell the customer where to pick up the order

A store has a pickup point per department. The order lines carry the property `pickupDepartment`, and the pickup SMS tells the customer where to go:

```
Your order is ready for pickup.
{CONDITIONAL_TEXT_START:OrderLines.pickupDepartment:Kitchen}Collect the kitchen products at the kitchen department.{CONDITIONAL_TEXT_END:OrderLines.pickupDepartment}
{CONDITIONAL_TEXT_START:OrderLines.pickupDepartment:Lighting}Collect the lighting products at the lighting department.{CONDITIONAL_TEXT_END:OrderLines.pickupDepartment}
{CONDITIONAL_TEXT_START:OrderLines.pickupDepartment:}Collect your order at the checkout.{CONDITIONAL_TEXT_END:OrderLines.pickupDepartment}
```

| Lines in the shipment | Text in the SMS |
| --- | --- |
| Two lines with `Kitchen` | The kitchen text, once |
| One line with `Kitchen` and one line with `Lighting` | The kitchen text and the lighting text |
| One line with `Kitchen` and one line without the property | The kitchen text |
| Lines without the property | The checkout text |

### Put the property on the order lines

The order lines must carry the property before the notification is sent. You can:

*   Copy it from the product categories with the order line setting `PropertiesToEnrichOrderLineFromCategory`. A category without the property uses the value of its parent category, when the parent category is also on the product, so you can set the value once on a parent category. See [order line settings](../Order/order-config.md#order-line-settings).
*   Copy it from the product with the order line setting `PropertiesToEnrichOrderLineFromProduct`.
*   Send it as a property on the order lines when you create the order through the API.

Omnium copies the properties when it enriches the order lines from the products, for example in the [Enrich Order from Products](../Order/workflow-steps/enrichment/enrich-order-from-products.md) workflow step. Run that step before the status that sends the notification.

## Things to know

Do not put a conditional block inside another conditional block. Blocks can follow each other, but nested blocks give an incorrect text.

*   A start tag without a matching end tag stays in the text as it is written. Check the key in the end tag when a tag shows in a sent message.
*   A condition on a value that no line or order has hides the block. Check the spelling of the value against the property on the order.

## Related pages

*   [Notification Templates](notification-templates.md)
*   [Order configuration](../Order/order-config.md)
*   [Enrich Order from Products](../Order/workflow-steps/enrichment/enrich-order-from-products.md)
*   [Process Notifications](scheduled-tasks/notifications/notification.md)
*   [SMS Client Settings](sms-client-settings.md)
