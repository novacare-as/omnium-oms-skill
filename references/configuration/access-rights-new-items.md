# New Items in Access Rights

Source: https://docs.omnium.no/docs/configuration/access-rights-new-items

> How new menu items, pages and functions from an Omnium release show up in the access rights tree, and how an administrator adds, hides or turns them off.

## Overview

Each tenant has its own navigation menu and its own access rights tree. You decide which menu items your users see, where they sit, and which roles reach each page and function.

When an Omnium release brings a new menu item or a new function, Omnium does not change your menu. The new item waits in Access Rights, marked **Not added**, and an administrator chooses what to do with it. A menu item waits as a dashed row in the tree, at the place where it will go. A function waits on the **Functions** tab of its page. Your own changes to the tree stay as they are: items you moved, renamed, hid or gave other roles are not touched.

Pages that an existing page cannot work without, such as its edit and print pages, are the exception. Omnium adds those automatically.

* * *

## Where you find the new items

Go to **Configuration → Authorization → Access Rights**.

A line above the tree shows how many items wait for a choice, for example "7 items are not in your routing". The line is gone when nothing waits.

| Kind of item | Where it shows | Choices |
| --- | --- | --- |
| Menu item | A row with a dashed border and a plus icon in the tree, at the place where it will be added | **Add** or **Hide** |
| Function | A row marked **Not added** on the **Functions** tab of its page. In the tree, the page has a badge with the number of functions that wait | **Add** or **Off** |
| Hidden page that Omnium does not add automatically | A row with a dashed border in the tree | **Add** |

You only see items for the areas your tenant has access to.

A function on a page that also waits has no row until you add the page, but it is in the count above the tree.

### Check an item before you choose

Select a dashed row in the tree. The right side shows the item marked **Not added**, with:

| Field | What it shows |
| --- | --- |
| Type | Menu item or Hidden page |
| Path | The address of the page |
| Roles that get access | The roles that reach the item when you add it. **Administrators only** when no role does |

The same **Add** and **Hide** buttons are on the right side and on the row.

* * *

## What each choice does

| Choice | Result |
| --- | --- |
| **Add** | The item is added to your tree at the marked place. A menu item shows in the menu after you reload the page |
| **Hide** | The item is added with **Visible in Navigation** turned off. It is not in the menu, but the roles that get access can still open the page by its address. You can turn **Visible in Navigation** on later in the **Settings** tab |
| **Off** | The function is added in the same state as **Disable for all**: no role has it |

Every choice takes the item off the count. When each item has a choice, the line above the tree is gone.

**Hide** does not close a page. To keep roles out of a page, add it and then remove the roles from it.

### Place and roles of an added item

*   **Place**: the item goes under the same parent as in the Omnium default menu, also when you moved that parent to another place in your tree. It lands next to its nearest neighbour from the default menu.
*   **Roles**: the item gets the roles that its parent has. When the parent has no roles of its own, because it is open to everyone or the item is at the top level, a new menu item or page is added for administrators only. An item that Omnium opens to specific roles, or to administrators only, keeps those roles instead. **Roles that get access** shows what the item gets before you add it.
*   **Item under a parent that also waits**: the row has the label **Follows its parent** and no buttons. Choose for the parent first; then the item gets its own buttons.

### Add everything under a node

Open the menu on a row in the tree and choose **Add all missing items**. The number after the name is the count of items that wait under that row, functions included. After you confirm, all of them are added with the choice **Add**, in one save. On the top row, the action covers the whole tree.

The action is greyed out when nothing waits under the row.

* * *

## Pages that Omnium adds automatically

A page often has pages of its own that are not in the menu, such as the page that opens when you edit or print an item. When a release adds such a page, Omnium adds it to your tree without a choice, with the roles of the page it belongs to. A new list page that waits for a choice gets these pages together with it when you add it.

You cannot delete an automatic page. For a page without pages below it, Omnium answers "Omnium adds this item automatically, so it cannot be deleted. Remove its roles or hide it from the menu." To keep roles out of it, remove the roles from the page.

* * *

## Permissions

The buttons **Add**, **Hide** and **Off**, and the action **Add all missing items**, need Administer access to **Access Rights**. The menu on a row opens with Update access.

* * *

## Related documentation

*   [Access Rights](../access.md)
*   [Embedded Applications](embedded-applications.md)
*   [Store Sales Budget](../Stores/store-sales-budget.md)
