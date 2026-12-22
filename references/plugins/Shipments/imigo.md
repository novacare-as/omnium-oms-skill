# IMI GO

Source: https://docs.omnium.no/docs/plugins/Shipments/imigo

> Integration with IMI GO for in-store shipment booking and PDF labels in Omnium.

Omnium integrates with IMI GO for shipment booking from stores. When a shipment is completed (for example from the In-Store app), Omnium books a consignment in IMI GO, stores the PDF label in Omnium so it can be printed from the In-Store app, and sets the tracking number and tracking link on the shipment.

The connector books shipments from a store to a customer. See [Not supported](imigo.md#not-supported) for what it doesn't do.

* * *

## Configuration Steps

1.  Navigate to: **Configuration > Settings > Orders > Shipping providers > Add New**
2.  Set **Shipping Provider** to `IMI GO` (gateway key `Imigo`) and fill in the settings below.
3.  Add a shipment option for each market that uses IMI GO. See [Shipment Options](imigo.md#shipment-options).

* * *

## Required Settings

| Field | Description | Example |
| --- | --- | --- |
| **Name** | Internal provider name | `ImiGo` |
| **Display Name** | Name shown to users | `IMI GO` |
| **Shipping Provider** | Select provider type | `IMI GO` |
| **Base URL** | IMI GO API URL (test or production), provided by IMI | `https://api.example.com` |
| **Merchant ID** | IMI GO API user (Basic authentication) | `your-api-user` |
| **Merchant Secret** | IMI GO API password (Basic authentication) | `your-api-password` |
| **Customer Number** | The IMI `dataGroup` for your account | `your-data-group` |

### Optional Settings

| Field | Description |
| --- | --- |
| **Add product names to label** | Use the product names of the shipment lines as the goods description. See [Data Mapping](imigo.md#data-mapping). |

### Properties

Add these as properties on the shipping provider:

| Property | Default | Description |
| --- | --- | --- |
| `TransportPayer` | `CONSIGNOR` | Who pays for the transport. Sent to IMI GO as `transportPayer`. |
| `DefaultPackageCode` | `PC` | Package type used for a package that has no package type. |

* * *

## Shipment Options

### Adding shipment options for each market

Configure shipping options under each market:

| Field | Description |
| --- | --- |
| **Shipping Provider** | Set to the IMI GO shipping provider |
| **Shipment Product** | The IMI `deliveryCode` (for example `POSTNORD_HOME`) |
| **Shipping Method** | Internal name for mapping. This is the shipping method on the shipment. |
| **Default package weight and dimensions** | Used when the shipment has no packages, or when a package has no weight or dimensions |

Delivery codes are defined by IMI GO. Get the codes for each shipping method from IMI.

To move a store from nShift to IMI GO, only configuration changes: point the shipping methods (shipment options) of the store at the IMI GO provider and set the delivery codes as `Shipment Product`.

* * *

## Booking Process

1.  The shipment request is built from the order, the shipment and the store.
2.  Omnium books a consignment in IMI GO.
3.  Omnium fetches the PDF label of each package from IMI GO and stores it in Omnium. The In-Store app opens the label from Omnium, so no IMI GO credentials are needed on the device.
4.  The tracking number, tracking link and label link are set on the shipment.

### Result

| Field | Value |
| --- | --- |
| Shipment ID | The IMI GO consignment ID |
| Tracking number | The goods item number of the first package |
| Tracking link | The consignment tracking link. Falls back to the tracking link of the first package. |
| Label link | The label of the first package |
| Per-package tracking | Each package gets its own goods item number, tracking link and label link |

* * *

## Data Mapping

### Sender

Mapped from the store the shipment is sent from. The store needs a complete address.

| IMI GO field | Source |
| --- | --- |
| Name | Store address name, otherwise store name |
| Address line 1 | Street name and street number |
| Postal code | Zip code |
| City | City |
| Country | Country code |
| Email | Store email |
| Phone and mobile phone | Store phone number |
| Party reference | Store ID |

### Receiver

Mapped from the shipment address.

| IMI GO field | Source |
| --- | --- |
| Name | First name and last name, otherwise name |
| Address line 1 | Address line 1 (address line 2 if line 1 is empty) |
| Address line 2 | Address line 2 |
| Postal code | Postal code |
| City | City |
| Country | Country code |
| Email | Shipment address email |
| Phone and mobile phone | Daytime phone number, then phone, then the order customer phone |
| Party reference | Order number |

The order number is also sent as the customer reference on the consignment and on each package.

### Packages

Each package on the shipment becomes one goods item. A shipment without packages gets one package from the default package of the shipment option.

| IMI GO field | Source |
| --- | --- |
| Weight | Package weight in kg, otherwise the default package weight |
| Length, width, height | Package dimensions in cm converted to metres, otherwise the default package dimensions |
| Package type | Package type, otherwise `DefaultPackageCode` |
| Description | See below |

The description is the first of these that has a value:

1.  The product names of the shipment lines in the package, when **Add product names to label** is set on the provider. A line with quantity above 1 is written as `name*quantity`, and names are separated by commas.
2.  The goods description of the shipment.
3.  `Goods`

### Text lengths

Text is cut to these lengths before it is sent.

| Field | Max length |
| --- | --- |
| Names, address lines, city, email, phone | 64 |
| Postal code | 15 |
| Description | 512 |

* * *

## Error Handling

### Error Keys

| Error Key | Severity | Description |
| --- | --- | --- |
| `ImiGoBookingError` | Error | IMI GO rejected the booking, or the request failed. The shipment fails with the message from IMI GO. |
| `ImiGoLabelMissing` | Warning | IMI GO accepted the booking, but the label could not be fetched or stored, or the booking result was incomplete. |

When `ImiGoLabelMissing` is set, the consignment exists in IMI GO and the shipment is treated as booked. Don't book it again, as that creates a second consignment. Get the label from IMI GO. If the booking result was incomplete, the tracking number can be missing as well.

* * *

## Not supported

*   Return shipments
*   Pickup points
*   Cancelling a booking
*   Shipment status tracking
*   Fetching available shipping products

* * *

## Getting started with testing

Use this checklist to test the connector against the IMI GO test environment.

1.  **Get test access from IMI.** You need the test API URL, an API user and password, the `dataGroup` for your account, and the delivery code for each in-store shipping method.
2.  **Create the shipping provider in Omnium.** Follow [Configuration Steps](imigo.md#configuration-steps) and use the test API URL as **Base URL**. Set **Merchant ID** and **Merchant Secret** to the API user and password, and **Customer Number** to the `dataGroup`.
3.  **Set up a shipment option on a test market.** Set **Shipping Provider** to the IMI GO provider, and **Shipment Product** to the delivery code. Set a default package weight, so a shipment without packages has a weight.
4.  **Check the test store.** The store needs a full address (name, street and number, zip code, city, country code), an email and a phone number.
5.  **Create a test order.** In the In-Store app, create a sale with home delivery from the test store, or create an order with a shipment from that store. Complete the shipment.
6.  **Check the result.** The shipment has a tracking number and a tracking link. The label opens and prints from the In-Store app.
7.  **Test two packages.** Complete a shipment with two packages. Check that each package has its own tracking number and label.
8.  **If it fails,** check these in order:
    *   The error on the shipment (`ImiGoBookingError` shows the message from IMI GO).
    *   The provider settings: Base URL, Merchant ID, Merchant Secret and Customer Number.
    *   The store address, email and phone number.
    *   The delivery code in **Shipment Product** on the shipment option.

### What to report back to Omnium

*   The order number
*   The shipment (shipping method and tracking number, if any)
*   The error text shown on the shipment, or the `ImiGoLabelMissing` warning

### Switching to production

On the shipping provider, set the production **Base URL** and the production API user, password and `dataGroup`. Confirm the delivery codes with IMI for the production environment.
