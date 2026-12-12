# OmniumPosFiscalSettings

How the In-Store App registers of the tenant meet the fiscal rules: the control system, the fiscal provider and the
reports.

**Fields:**

- `isKontantnotaModeEnabled`: boolean — Whether a Swedish register goes on selling while its control system cannot be used, and documents each sale with a kontantnota in its own series (bokföringslagen 5 kap. 7 §). The register records the outage, and the merchant must document it and report it to Skatteverket (SKVFS 2021:18 4 kap. 1 §). The cashier confirms once per outage. Off by default: the register then stops selling until the control system can be used again. Only Swedish registers with a fiscal provider use it; other registers do not change. Omnium stores a kontantnota it receives also when this is off.
- `serviceProductTypes`: List<string>, nullable — The product types (matched on `ProductType` of the order line, without case) that the registers sell as a service. Each line of a sale or return is recorded as goods or a service, and the fiscal receipt sent to the fiscal provider states it. A Swedish X and Z report counts the goods and the services sold apart, and the journal export states for each article whether it is goods or a service. Shipping, subscriptions and rentals are services whatever the list holds. Null means the default list of service product types.
