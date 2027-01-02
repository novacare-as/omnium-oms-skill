# Product Lists

Source: https://docs.omnium.no/docs/Product/product-lists

> Named, saved sets of products with a quantity each, filled from searches, orders, purchase orders, deliveries, files or the API.

A product list is a named, saved set of products. Each item in the list is a variant (SKU) or a whole product, with a quantity and an optional comment. Users fill a list in the Omnium UI, and integrations fill it through the [Product Lists API](product-lists/api-reference.md). Use a list to collect the products for a later task, for example the products to print price labels for, or the products to put in a campaign.

A list does nothing with its products on its own. To act on the products, open the list in the product search with **Show in product search**. Every bulk action of the product search then works on the products of the list.

## Access

The menu item **Products → Product lists** is shown to a role that has access to **Product lists** under **Configuration → Authorization → Access Rights → Products → Product lists**. Read shows the lists, Create lets the role create and copy lists, Update lets it change items and status and add products to a list from other pages, and Delete lets it delete lists. Only administrators have access until a tenant gives it to other roles.

## Lists

**Products → Product lists** shows the lists, with the newest change first. You can filter on status, list type, store and free text, and sort on name, last change and expiry date.

| Field | Description |
| --- | --- |
| Name | Required, at most 200 characters |
| List type | One of the list types in the settings. Decides when the list is deleted. Empty gives the built-in type **Standard** |
| Stores | The stores the list is for. A list with no store is a central list |
| Assigned to | The user who works on the list |
| Tags | Free tags, used in the search |
| Description | Free text |

A list has one of these statuses:

| Status | Description |
| --- | --- |
| `Open` | Items can be added, changed and removed |
| `Locked` | The items cannot be changed |
| `Done` | The work on the list is done. The items cannot be changed |
| `Archived` | The list is kept for reference. The items cannot be changed |

A list that is not open shows its items read-only, with a button to open it again.

## Adding products

On the list page, **Add products** adds products to the list:

*   **Search products** opens the product search.
*   **Paste SKUs or GTINs** takes one product per line: the SKU ID, the product ID or the GTIN, and then an optional quantity, separated by a tab, a semicolon or a space.
*   **Import from Excel** reads an Excel file. Map one column to `SkuId`, `ProductId` or `Gtin`. `Quantity` and `Comment` are optional.
*   **Add from another product list** adds the items of the selected lists, with their quantities and comments. The selected lists do not change.

Other pages have **Add to product list** in their menu. It adds the selected products or lines to an existing open list, or creates a new list with them:

| Page | What is added |
| --- | --- |
| Product search | The selected products, or all the hits of the search |
| Product page | The product |
| Order | The selected order lines, or all lines. The order search adds the lines of the selected orders |
| Purchase order | The selected purchase order lines, or all lines. The purchase order search adds the lines of the selected purchase orders |
| Delivery | The lines of the delivery |

From an order, a purchase order or a delivery, you choose the quantity: the ordered, delivered, received or expected quantity, 1 of each, or no quantity. A product that is already in the list gets the quantity added to it. More than 1,000 products are added in the background, and the dialog shows the progress.

A code is matched to a product in this order: a SKU ID or a GTIN gives the variant, and a product ID gives the whole product. A product with no variants is added by its own SKU. Codes that give no product are shown in the result.

## Sources

Each list remembers where its items came from. A source is a search, an order, a purchase order, a delivery, an import, the API or another list, and each order, purchase order and delivery is a source of its own. The **Sources** panel shows each source with the number of items and the quantity it added.

When you remove a source, the quantity it added is taken off its products. Products that no other source added are removed from the list. A list has at most 1,000 sources.

## Items

Changes to items are saved at once. Change the quantity in the table, or select items and use **Set quantity** or **Remove from list**. **Export** writes the items to Excel. **Copy to a new list** creates a new list with the same items, and **Merge another list into this** adds the items of another list.

A list holds at most 50,000 items.

## List types and deletion

List types are set in **Configuration → Settings → Products → Products**, on the **General** tab, in the **Product lists** card. A list type has an ID, a name and the number of days a list is kept after its last change. 0 days keeps the lists of the type until someone deletes them.

A tenant with no list types uses the built-in type **Standard**, which deletes a list 200 days after its last change. **Keep permanently** on the list page keeps one list, whatever its type. Omnium deletes the expired lists once a day.

## Product search filter

The product search has a **Product list** filter. It shows the products in the selected lists. The selected lists can have at most 60,000 items together.

## Related

*   [Product Lists API](product-lists/api-reference.md)
*   [Product search](api-reference/product-search.md)
