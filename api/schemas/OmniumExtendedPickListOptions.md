# OmniumExtendedPickListOptions

Options for the Extended print of the pick list. Each option leaves something out of the print.

**Fields:**

- `hideInternalComments`: boolean, nullable — The internal comments of each order are left out of the Extended print, found under Internal in the pick list's Print menu.
- `hideCanceledProducts`: boolean, nullable — The Cancelled quantity column is left out of the Extended print. Cancelled lines are still listed.
- `hideSupplier`: boolean, nullable — The supplier name under each product is left out of the Extended print.
- `hideAlternativeProductName`: boolean, nullable — The alternative product name under each product is left out of the Extended print.
- `hideDeliveredQuantity`: boolean, nullable — The Delivered quantity column is left out of the Extended print.
- `hidePackages`: boolean, nullable — Package and bundle lines are left out of the Extended print, so only the products inside them are listed.
- `hideOrderLineComments`: boolean, nullable — Order line comments are left out of the Extended order template.
