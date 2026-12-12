# OmniumCustomerClubSignUpSettings

Sign-up points for new members.

**Fields:**

- `signUpPointAmount`: number (decimal) — The points that a new member gets when the membership is approved. 0 gives no points.
- `signUpPointValidInDays`: integer (int32) — The number of days that members can use the sign-up points. Must be more than 0 for Omnium to give sign-up points.
- `onlyAppliesForMembersWithProperty`: boolean — Only customers with the property ReceiveSignUpPoints set to true get sign-up points.
