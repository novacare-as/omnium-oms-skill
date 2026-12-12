# OmniumProductAlertSettings

Settings for product alerts.

**Fields:**

- `alertIsDeactivatedThreshold`: integer (int32) — Alerts older than this many days are deactivated when the scheduled task runs. 0 means alerts stay active.
- `isProductAlertEnabled`: boolean — Customers can subscribe to alerts on a product, and the product page shows them. The scheduled task for product alerts sends them. When off, the API refuses new alerts and the task does not run.
- `defaultSource`: string, nullable — Label used for alerts that carry no Source, which is how every alert registered before the field existed looks. Set it to the channel those alerts came from (typically the webshop) and they fold into that facet bucket instead of disappearing from the filter.
