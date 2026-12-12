# OmniumConnectorImplementationRegistration

Whether Omnium has a connector registered for one implementation a connector lists. Omnium computes
this value from the code it runs. It is not a setting.

**Fields:**

- `implementation`: string, nullable — The implementation as the connector lists it, for example "IOrderExportConnector".
- `isRegistered`: boolean — True when Omnium has an implementation of `implementation` registered under the connector name.
