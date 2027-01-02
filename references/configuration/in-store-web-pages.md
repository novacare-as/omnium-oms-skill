# Web Pages in the In-Store App

Source: https://docs.omnium.no/docs/configuration/in-store-web-pages

> Embed your own web page in the Omnium In-Store app as a tile, an inline panel or a menu page, read the sale, product, order or customer it is shown for, and send actions and events back.

## Overview

The Omnium In-Store app (the POS) can show your own web application in a web view. It is the In-Store counterpart of a [GUI extension](gui-extensions.md) with an iframe URL in the Omnium UI: the app loads your URL, fills in values from the register and the object on screen, and gives the page a context object. Unlike an iframe in the Omnium UI, the page can also send a small set of actions back to the app.

A web page shows in one of three ways:

| Shows as | What the user sees |
| --- | --- |
| **Modal** | A tile or a menu item that opens the page in a window over the app |
| **Inline** | The page itself, in a block or a panel on the screen |
| **Full page** | An entry in the app's menu that opens the page as a page of its own |

Where a web page can be placed, and the object it is shown for:

| Place | Modal | Inline | Object |
| --- | --- | --- | --- |
| Start page (the sale page) | Tile | Block | The active sale (cart) |
| Quick Access | Tile | Block | The active sale |
| Folder on the start page or in Quick Access | Tile | — | The active sale |
| Product page | A row that opens the window | Block | The product |
| Order page | Item behind the **Web pages** button | Panel | The order |
| Customer page | Item behind the **Web pages** button | Panel | The customer |
| Purchase order page | Item behind the **Web pages** button | Panel | The purchase order |
| Delivery page | Item behind the **Web pages** button | Panel | The delivery |
| Cart menu | Item in the cart's action menu | — | The active sale |
| App menu (side menu, bottom menu, **More**) | — | — | None. The page opens as a full page |

The values the app gives a page are not signed, and they are not proof of identity. Use them to decide **what** to show, and authenticate the user in your own application before you grant access. See [Sessions and security](in-store-web-pages.md#sessions-and-security).

* * *

## Setting up a web page

Web pages are part of the POS device settings in Omnium, so you can set them for all markets, for a market, for a store or for one device, and lock them for the levels below. Each place has its own section:

| Section in the POS device settings | Places |
| --- | --- |
| **Home items** | Start page and its folders |
| **Quick Access dashboard** | Quick Access and its folders |
| **Product page layout** | Product page |
| **Navigation bar**, with the **Add web page** button | App menu |
| **Web pages on pages** | Order page, customer page, cart menu, purchase order page, delivery page |

The editor in Omnium takes up to 10 web pages in the app menu. They are covered by one access right in the POS role editor, **Web pages in the menu**, which every role has until you limit it.

The web page form has these fields. Not every field is offered in every place.

| Field | Description |
| --- | --- |
| **URL** | The address of your page, an `http` or `https` address. The app refuses an address with another scheme. It can hold merge tags and placeholders, see [Context in the URL](in-store-web-pages.md#context-in-the-url) |
| **Tile name** | The name on the tile or the menu item, and the name of the event that the button logs |
| **Icon** | The icon on the tile or the menu item |
| **Show as** | **Modal** or **Inline**. Not offered in a folder, in the cart menu or in the app menu |
| **Title** | Shown over the page. When empty, the name is shown |
| **Description** | Shown under the title. An inline page shows it behind an info button in the title row |
| **Modal size** | `small`, `medium`, `large` or `fullscreen`, for a page that shows as a modal |
| **Reload cart when dialog closes** | The app reads the active sale again from Omnium when the window closes. Use it when your backend changes the cart through the API while the page is open. |
| **Enable incognito** | The page runs in a private session, see [Sessions and security](in-store-web-pages.md#sessions-and-security) |
| **Button text** | Adds a button under the page, see [The button](in-store-web-pages.md#the-button). Leave empty for no button |
| **Form fields** | Values the button asks the user for before it sends. Each field has a **Name** and a **Start value** |
| **Tags** | Limits the web page to objects with one of the tags, see [Showing a web page only for some objects](in-store-web-pages.md#showing-a-web-page-only-for-some-objects) |

* * *

## Context in the URL

The app fills in two kinds of values in the URL before it loads the page.

### Merge tags

A merge tag is a name in single braces. Which tags resolve depends on the place:

| Place | Merge tags |
| --- | --- |
| Start page, Quick Access, folder, cart menu, app menu | `{deviceStoreId}`, `{cartStoreId}`, `{cartId}`, `{customerId}`, `{customerNumber}`, `{customerPhone}`, `{customerEmail}` |
| Product page | `{productId}`, `{sku}`, `{ean}`, `{productName}`, `{deviceStoreId}`, `{marketId}`, `{cartId}`, `{customerId}` |
| Order page | `{orderId}`, `{orderNumber}`, `{orderStoreId}`, `{marketId}`, `{customerId}`, `{customerNumber}`, `{customerEmail}`, `{customerPhone}`, `{deviceStoreId}`, `{cartId}` |
| Customer page | `{customerId}`, `{customerNumber}`, `{customerEmail}`, `{customerPhone}`, `{customerType}`, `{deviceStoreId}`, `{marketId}`, `{cartId}` |
| Purchase order page | `{purchaseOrderId}`, `{purchaseOrderNumber}`, `{supplierId}`, `{supplierName}`, `{purchaseOrderStoreId}`, `{marketId}`, `{deliveryId}`, `{deviceStoreId}` |
| Delivery page | `{deliveryId}`, `{warehouseCode}`, `{sscc}`, `{deliveryTrackingNumber}`, `{deviceStoreId}`, `{marketId}` |

*   `{deviceStoreId}` is the store of the register. `{cartStoreId}`, `{orderStoreId}` and `{purchaseOrderStoreId}` are the store of the object.
*   `{cartId}` and the customer tags of the first row come from the active sale. They are empty when there is no sale, or no customer on it.
*   `{marketId}` is the market of the order or the purchase order on those pages, and the market of the register elsewhere.
*   `{sku}` is empty for a product with variants. `{customerType}` is `private` or `business`.
*   The value of a merge tag is URL-encoded in every place.

### Placeholders

A placeholder is a path in double braces, as in the [GUI extensions](embedded-applications.md#context-in-the-url) of the Omnium UI. The path starts at one of these roots:

| Root | Resolves to | Available |
| --- | --- | --- |
| `{{tenantId}}` | The tenant identifier | Everywhere |
| `{{language}}` | The language code of the app | Everywhere |
| `{{selectedStoreIds}}` | The store of the register | Everywhere |
| `{{user.id}}`, `{{user.email}}`, `{{user.name}}`, `{{user.firstName}}`, `{{user.lastName}}` | The Omnium user that is signed in on the device. `id` is the email address in lower case | Everywhere |
| `{{employee.id}}`, `{{employee.name}}` | The employee chosen on a device that uses employees. Empty on other devices | Everywhere |
| `{{device.id}}`, `{{device.storeId}}`, `{{device.marketId}}` | The register | Everywhere |
| `{{cart.<path>}}` | The active sale, by the JSON property names of the cart | Everywhere. Empty when there is no sale |
| `{{customer.id}}`, `{{customer.number}}`, `{{customer.name}}`, `{{customer.email}}`, `{{customer.phone}}` | The customer of the sale, of the order on the order page, or the customer on the customer page. The customer page adds `{{customer.type}}` | Not on the purchase order and delivery pages |
| `{{product.<path>}}` | The product | Product page |
| `{{order.<path>}}` | The order | Order page |
| `{{purchaseOrder.<path>}}` | The purchase order | Purchase order page |
| `{{delivery.<path>}}` | The delivery | Delivery page |
| `{{dataObject.<path>}}` | The object of the place: the cart, product, order, customer, purchase order or delivery | Everywhere but the app menu |

A path walks nested objects with dots and takes an item of a list by its index, for example `{{order.orderForm.lineItems.0.code}}`. The value of a placeholder is always URL-encoded. A path that does not resolve, or that ends at an object or a list, gives an empty string.

```
https://app.example.com/loyalty?tenant={{tenantId}}&store={deviceStoreId}&customer={{customer.number}}&lang={{language}}
```

Never place an API key, a token or another secret in the URL. Every device and every signed-in user of the store can read the layout that holds it, and the URL ends up in your own server logs. An email address or a phone number in the URL ends up in those logs too.

* * *

## Context in the page

Before any script of your page runs, the app sets `window.__omniumContext`. It holds the merge tags of the place by name, the object of the place, and the user, the employee and the register.

A page on the order page gets:

```json
{
  "orderId": "C123456",
  "orderNumber": "C123456",
  "orderStoreId": "oslo-city",
  "marketId": "NOR",
  "customerId": "CUST-88213",
  "customerNumber": "88213",
  "customerEmail": "anna.berg@example.com",
  "customerPhone": "+4791234567",
  "deviceStoreId": "oslo-city",
  "cartId": "",
  "objectId": "C123456",
  "className": "Order",
  "dataObject": { "id": "C123456", "orderNumber": "C123456", "orderForm": { "lineItems": [] } },
  "user": {
    "id": "kasse1@example.com",
    "email": "kasse1@example.com",
    "name": "Oslo City Kasse 1",
    "firstName": "Oslo City",
    "lastName": "Kasse 1"
  },
  "employee": { "id": "1042", "name": "Jonas Lie" },
  "device": { "id": "d7c1b0a2", "storeId": "oslo-city", "marketId": "NOR" },
  "source": "instore"
}
```

| Field | Type | Description |
| --- | --- | --- |
| The merge tags of the place | string | One field per merge tag, with the name of the tag and without braces. Empty strings when there is no value |
| `objectId` | string | The id of the object. Empty when the object is the active sale and there is no sale |
| `className` | string | `Cart`, `Product`, `Order`, `Customer`, `PurchaseOrder` or `Delivery` |
| `dataObject` | object | The object as JSON, without the values listed in [Sessions and security](in-store-web-pages.md#sessions-and-security). `null` when the object is the active sale and there is no sale |
| `user` | object | The Omnium user that is signed in on the device: `id`, `email`, `name`, `firstName`, `lastName` |
| `employee` | object | `id` and `name` of the employee chosen on the device. `null` on a device that does not use employees |
| `device` | object | `id`, `storeId` and `marketId` of the register |
| `source` | string | Always `instore`. Use it to tell the app from the Omnium UI when one page serves both |

A page in the app menu is shown for no object. It gets `tenantId`, `language`, `cart` (the active sale) and `customer` (the customer of the sale) in place of `objectId`, `className` and `dataObject`.

### When the context changes

An inline page stays on screen while the user works, so its context can change: another sale, another customer on the sale, or the object read again. The app then does one of two things:

*   When the new values change the URL, the app loads the page again with the new URL.
*   When the URL stays the same, the app sets `window.__omniumContext` again and sends the page a message with the new context.

Messages from the app arrive as an `omniumMessage` event on `window`, with the payload in `event.detail`:

```
window.addEventListener('omniumMessage', (event) => {
  const message = event.detail;
  if (message.type === 'context') {
    render(message.context);
  }
});

render(window.__omniumContext);
```

| `type` | Sent when | Other fields |
| --- | --- | --- |
| `context` | The context changed, or the page asked for it with `getContext` | `context`: the same shape as `window.__omniumContext` |
| `scan` | The camera scanner closed after the `scan` action | `code`: the scanned code, or `null` when the user cancelled or the device has no camera scanner |
| `triggered` | The button of the page logged its event | `name`: the name of the web page. `properties`: the form values, each with `key`, `value` and `valueType` |

* * *

## Page actions

A page asks the app to do something by calling the `OmniumApp` handler with an action:

```
window.flutter_inappwebview.callHandler('OmniumApp', {
  action: 'showSnackbar',
  message: 'Loyalty points added'
});
```

| Action | Fields | What the app does |
| --- | --- | --- |
| `closeDialog` | — | Closes the window of a modal page. Ignored for an inline page and a full page |
| `showSnackbar` | `message` | Shows the message in a bar at the bottom of the app. The window of a modal page can cover the bar |
| `reloadCart` | — | Reads the active sale again from Omnium, and gives the page the new context |
| `reloadObject` | — | Reads the object of the page again: the order, the customer, the purchase order or the delivery. Where the object is the active sale it does the same as `reloadCart`. Not available on the product page and in the app menu |
| `getContext` | — | Sends a `context` message with the context as it is now |
| `resize` | `height` | Sets the height of the page area in pixels, between 120 and 1200. It works for an inline page in a list that scrolls, such as a panel on the order page. A page in a grid cell on the start page and a modal page keep their size |
| `openOrder` | `id` | Opens the order page for the order, when the user has access to orders |
| `openCustomer` | `id`, `isBusiness` | Opens the customer page, when the user has access to customers. Set `isBusiness` to `true` for a business customer |
| `openProduct` | `id` | Opens the product page, when the user has access to products |
| `scan` | — | Opens the camera scanner on a phone or a tablet, and sends a `scan` message with the result |

The app ignores an action it does not know, so a page can send a newer action to an older app without an error.

A page that moved to another host than the one in its **URL** can call only `closeDialog` and `showSnackbar`. The app ignores the other actions from it, see [Sessions and security](in-store-web-pages.md#sessions-and-security).

No action changes a sale, an order or a customer. To change data, call the Omnium API from your **backend**, then send `reloadCart` or `reloadObject` so the app shows the change.

* * *

## The button

A web page with a **Button text** gets a button under the page. A press on the button logs the event `200001` (GuiExtensionTriggered) in Omnium, the same event that a [GUI extension](gui-extensions.md) with a webhook logs. No webhook is called from the app: subscribe to the event through the [Events system](../Integrations/events.md) to act on it.

When the web page has **Form fields**, the button first opens a form with one text field per form field, filled in with its start value. The user can change the values before sending.

The event has:

| Part of the event | Value |
| --- | --- |
| Message | The name of the web page: the tile name, else the title, else the button text |
| Class name and object id | The object of the place, as `className` and `objectId` in the context. A page in the app menu has no object and the class name `GuiExtension` |
| Store and market | The store and the market of the register |
| User | The Omnium user, and the employee when the device uses employees |
| Attachments | One per form field, with the name of the field and the value that the user sent |
| Properties | `source` (`instore`), `place`, `blockId` (the id of the web page in the layout) and `deviceId` |

`place` is one of `home`, `quickAccess`, `folder`, `productPage`, `menu`, `order`, `customer`, `cart`, `purchaseOrder` and `delivery`.

A button sends at most 50 form values. The name of a field has at most 100 characters and a value at most 2000. The button needs a connection to Omnium, so it is disabled while the register is offline. After the event is logged, the page gets a `triggered` message.

* * *

## Showing a web page only for some objects

A web page with **Tags** shows only when the object of its place has at least one of the tags. The comparison is exact. A web page without tags always shows.

| Place | The tags that are compared |
| --- | --- |
| Start page, Quick Access, folder, cart menu | The tags of the active sale. A web page with tags does not show when there is no sale |
| Product page | The tags of the product |
| Order page | The tags of the order |
| Customer page | The tags of the customer |
| Purchase order page | The tags of the purchase order |
| Delivery page | The tags of the delivery |

* * *

## Sessions and security

*   **Addresses.** The app opens `http` and `https` addresses only. Use `https`: a page on `http` is not encrypted.
*   **Cookies and storage.** A web page keeps its cookies and local storage on the device between uses, so a user who signed in to your application stays signed in. With **Enable incognito** the page runs in a private session that starts empty each time. Use it on a register that several people share.
*   **No Omnium token.** The app does not give the page its API token. When your application needs data from Omnium, call the API from its backend with its own API user, as described in [API Security](../Security/api-security.md).
*   **Other hosts.** The context, the messages and the page actions are for the host in the **URL** of the web page, with or without `www.`. When the page moves to another host, such as another subdomain, it gets no `window.__omniumContext` and no `omniumMessage` event, and it can call only `closeDialog` and `showSnackbar`. The same applies when a page on `https` moves to `http`. If your sign-in is on another host, send the user back to the host in the **URL** afterwards.
*   **Frames.** A frame inside your page can call the same actions as the page itself. Embed only content that you trust.
*   **Values that are left out.** The context and the placeholders never hold the `socialSecurityNumber` of a customer or the `secretKey` of a cart or an order. They hold `cost`, `costTotal`, `costInDefaultCurrency`, `lineItemsCost` and `grossProfitPercent` only when the user has access to cost prices. The purchase prices of a purchase order are always there. The code of a gift card, a credit note or store credit shows only its last 4 characters.
*   **Identity.** The context names the Omnium user and the employee on the register, and it is not signed. Establish your own session before you show or change anything that needs protection.
*   **Secrets.** The settings of a web page reach every device they apply to. Do not put a key or a token in the URL or in a start value of a form field.

* * *

## App versions

The parts of this page came with different versions of the In-Store app. An older app handles a newer setting in this way:

| Setting | An app from before it |
| --- | --- |
| **Show as** | Shows the web page as a tile on the start page and in Quick Access, and inline on the product page |
| The context beyond the merge tags | Gives `window.__omniumContext` the merge tags only: no `objectId`, `className`, `dataObject`, `user`, `employee`, `device` or `source`. It sends no `omniumMessage` event |
| Page actions other than `closeDialog` and `showSnackbar` | Ignores them |
| URL-encoded merge tags | Can insert the value as it is on the start page, in Quick Access and in a folder |
| Placeholders in double braces | Leaves them unchanged in the URL |
| **Button text**, **Form fields**, **Tags** | Shows the web page without the button, and always shows it |
| **Web pages in the menu** | Does not show them |
| **Web pages on pages** | Does not show them |

### Windows tills before Windows 10 version 1803

On a Windows till older than Windows 10 version 1803, the app shows a web page in a separate native window. On these tills:

*   A web page set to **Inline** shows as a modal: a tile, a row on the product page, or an item behind the **Web pages** button.
*   `window.__omniumContext` and the `OmniumApp` handler are set after the page has loaded, not before its first script. A handler of the `load` event can run before that, so wait until `window.__omniumContext` exists.
*   Only `context` messages arrive, also as the answer to `getContext`. The page gets no `scan` and no `triggered` message.

* * *

## Related Documentation

| Topic | Link |
| --- | --- |
| Embedding an application in the Omnium UI | [Embedded Applications](embedded-applications.md) |
| GUI extensions and the GuiExtensionTriggered event | [GUI Extensions](gui-extensions.md) |
| Subscribing to events | [Events](../Integrations/events.md) |
| API authentication and credentials | [API Security](../Security/api-security.md) |
