# OmniumStoreSettings

Settings for stores.

**Fields:**

- `storeGroups`: List<[`OmniumStoreGroup`](OmniumStoreGroup.md)>, nullable — The store groups that classify stores, for example by owner in a franchise. A store can be in one store group only.
- `defaultProperties`: List<[`OmniumDefaultPropertyItem`](OmniumDefaultPropertyItem.md)>, nullable — Property definitions that Omnium adds to stores when they are edited.
- `isStoreSearchByZipDefault`: boolean — Not in use. Omnium does not read this value.
- `renderStoreMapWithStandardStyle`: boolean — When true, the Google Maps components in the UI use the standard Google style instead of the Omnium style.
- `storeRoles`: List<[`OmniumStoreRole`](OmniumStoreRole.md)>, nullable — The store roles of the tenant. A store can have more than one role, and order allocation can use the roles to limit which stores and warehouses it selects, for example for click and collect or ship from store.
- `deleteAdditionalOpeningHoursThreshold`: integer (int32), nullable — Deleting opening hours order than x days. The value must be greater than 0. If 0, no opening hours will be deleted.
- `requireOrganizationNumberForPhysicalStores`: boolean — Physical stores (not virtual, not web warehouses) must have an organization number, which receipts print. Checked when a user saves a store and when a till registers.
- `archiveInactiveMobilePosDevicesAfterDays`: integer (int32), nullable — Mobile POS devices not seen for this many days are archived. Fixed registers are never archived automatically. Null or 0 turns it off.
