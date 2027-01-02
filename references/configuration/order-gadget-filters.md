# Order Gadget Filters

Source: https://docs.omnium.no/docs/configuration/order-gadget-filters

> Filter the order gadgets on the dashboard by order type, shipping method, period and order tags.

## Overview

The order gadgets on the dashboard have properties that control which orders they include. You can add the same gadget several times with different filters, for example one that shows all orders and one that leaves out orders with a specific tag.

## Set the filters on a gadget

1.  Click the cog icon on the gadget. The icon is not available on a dashboard you cannot edit.
2.  Set one or more filters under **Properties**.
3.  Click **Save**.

## Available filters

| Property | Description |
| --- | --- |
| **Name** | Heading of the gadget. Replaces the default heading |
| **Order types** | Include only orders with one of the selected order types |
| **Shipping method** | Include only orders with the selected shipping method |
| **Period** | Include only orders created in the period: today, yesterday, or this or last week, month or year |
| **Tags** | Include only orders that have at least one of the selected tags |
| **Excluded tags** | Leave out orders that have at least one of the selected tags |

An order must match all the filters you set. If an order has both a tag in **Tags** and a tag in **Excluded tags**, it is left out.

## Gadgets with order filters

| Gadget | Tag filters | Period when none is selected | Opens the order list |
| --- | --- | --- | --- |
| **Order totals** | Yes | This month | Yes, click the numbers |
| **Revenue overview** | Yes | Last 30 days | Yes, click a bar |
| **Key numbers** | Yes | Last 30 days | No |
| **Top 10 salespeople** | Yes | Last 30 days | No |
| **Salespersons number of sales** | Yes | Last 30 days | No |
| **Sales channels** | Yes | Last 30 days | No |
| **Key numbers - Completed orders last 30 days** | No | Last 30 days | No |

**Key numbers - Completed orders last 30 days** has the other filters, but not **Tags** and **Excluded tags**, because the data it reads does not contain order tags. Its **Period** filters on the date the order was completed, not the date it was created.

## Filter on order tags

The **Tags** and **Excluded tags** lists show the order tags from **Configuration → Settings → Orders → Properties → Tags**. A tag with a translation key is shown with its translated label, and you can search for it by that label.

You can also type a tag that is not in the list. Use this for tags that an integration or a [workflow step](../Order/workflow-steps/enrichment/add-order-tags.md) adds to orders without the tag being in the settings. Upper and lower case make no difference.

## Open the orders behind a gadget

When you open the order list from **Order totals** or **Revenue overview**, the filters of the gadget are applied to the list, including **Tags** and **Excluded tags**.

Both tag filters are also available in the order list itself. Click **Advanced search** in the search field, and find **Tags** and **Excluded tags** under **Order info**. These lists show only the tags from the order settings. A tag that is not in the settings still works as a filter when it comes from a gadget or a saved search.

## Related

*   [Add Order Tags](../Order/workflow-steps/enrichment/add-order-tags.md)
*   [Order search filters in the API](../Order/api-reference.md#filters)
