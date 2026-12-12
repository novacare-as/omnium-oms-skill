# OmniumCustomerClubBirthdaySettings

Birthday points for members.

**Fields:**

- `birthdayPointAmount`: number (decimal) — The points that members get on their birthday. 0 gives no points, unless MarketSettings gives points for the market of the member.
- `birthdayPointsValidInDays`: integer (int32) — The number of days that members can use the birthday points. Must be more than 0 for Omnium to give birthday points.
- `marketSettings`: List<[`OmniumCustomerClubMarketBirthdaySettings`](OmniumCustomerClubMarketBirthdaySettings.md)>, nullable — Birthday points for specific markets. A member in one of these markets gets the points of that market instead of BirthdayPointAmount.
