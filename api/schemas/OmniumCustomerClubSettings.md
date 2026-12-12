# OmniumCustomerClubSettings

Settings for the customer club.

**Fields:**

- `isEnabled`: boolean — When true, members earn points on orders and get sign-up points and birthday points. When false, Omnium calculates and gives no points.
- `defaultBonusLevel`: number (decimal) — The points that members earn as a percentage of the paid amount on each order line. 5 gives 5 points for each 100 paid.
- `bonusOnlyOnFullPriceItems`: boolean — When true, order lines with a discount show no estimated points in the cart. Omnium still calculates the points of the order on all lines.
- `pointsValidInDays`: integer (int32) — The number of days that members can use earned points before the points expire. 0 means that points do not expire.
- `expirePointsNotificationThreshold`: integer (int32) — Members get a message when points expire within this number of days. 0 sends the message on the day that the points expire.
- `posOrdersNotLinkedToOrginalOrder`: boolean — When true, Omnium matches a return that is registered as a separate POS order to the earlier orders of the member, and removes the points earned on the returned items.
- `posOrderNumberOfDaysLookUp`: integer (int32) — The number of days back that Omnium searches for the original order. Must be more than 0 for the matching to run.
- `interests`: List<[`OmniumCustomerClubInterest`](OmniumCustomerClubInterest.md)>, nullable — The interests that members can select.
- `birthdaySettings`: [`OmniumCustomerClubBirthdaySettings`](OmniumCustomerClubBirthdaySettings.md)
- `signUpSettings`: [`OmniumCustomerClubSignUpSettings`](OmniumCustomerClubSignUpSettings.md)
- `receiveMonthlyStoreReport`: boolean — When true, Omnium sends a monthly report of new members and total members per store to MonthlyReportReceiveEmailAddress.
- `monthlyReportReceiveEmailAddress`: string, nullable — The email address that gets the monthly store report.
- `monthlyReportReceiveEmailAddressBcc`: string, nullable — The BCC email address for the monthly store report.
- `deleteMembersWithoutConsents`: boolean — If set to true, members without consents will be deleted if InactiveDaysBeforeDeletion is bigger than days since sign up.
- `endMembershipsForMembersWithoutConsents`: boolean — If set to true, members without consents will get ended membership if InactiveDaysBeforeDeletion is bigger than days since sign up.
- `daysToPassBeforeInactiveMembersAreDeleted`: integer (int32), nullable — Specifies how many days that can pass for members without consents before deletion or ended membership.
- `daysToPassBeforeSendingApproveReminder`: integer (int32), nullable — Specifies how many days that can pass for not approved members before sending reminder
- `properties`: List<[`OmniumPropertyItem`](OmniumPropertyItem.md)>, nullable — Custom properties
- `customerClubTierSettings`: [`CustomerClubTierSettings`](CustomerClubTierSettings.md)
- `copyConsentsToPrivateCustomer`: boolean, nullable — When a membership is saved, its consents are copied to the private customer.
- `unsubscribeMessage`: List<[`OmniumPropertyItem`](OmniumPropertyItem.md)>, nullable — The text on the page where members leave the club, per market ID or language code. A market ID wins over a language code. {CUSTOMER_CLUB_MEMBER_BALANCE} is replaced with the member's balance.
- `pointBalanceEmailSettings`: [`OmniumCustomerClubPointBalanceEmailSettings`](OmniumCustomerClubPointBalanceEmailSettings.md)
- `bonusPointsPendingDays`: integer (int32), nullable — Number of days earned points are held as pending before they become spendable, typically matching the return window. Null or zero means points are spendable as soon as they are earned. The delay is added on top of `PointsValidInDays`, so the member still gets the full validity period once released.
- `sendCCNotificationsOnlyToCusomersWithConsents`: boolean — Birthday, balance and expiring-points messages go only to members who have approved the consents for email or SMS. Describe this in the club terms on your website.
