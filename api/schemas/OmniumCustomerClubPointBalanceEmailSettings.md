# OmniumCustomerClubPointBalanceEmailSettings

Settings for the messages that tell customer club members their point balance.

**Fields:**

- `pointBalanceThreshold`: integer (int32), nullable — Members with at least this many points get a balance message, and another after the days below while the balance stays this high. Empty or 0 sends none.
- `minimumDaysBetweenNotification`: integer (int32), nullable — The least number of days between two balance messages to the same member. Must be more than 0 for balance messages to be sent.
