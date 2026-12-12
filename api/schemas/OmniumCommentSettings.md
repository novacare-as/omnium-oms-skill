# OmniumCommentSettings

Settings for comments, such as the sender of messages sent from comments and mentions of users.

**Fields:**

- `sendSmsAs`: string, nullable — The sender on text messages sent from project comments: the standard SMS sender, or the market group label of the project's market.
- `sendEmailAs`: string, nullable — The sender name on emails sent from project comments: the tenant name, or the name of the project's main store. The address is always the standard sender address.
- `isMentionsEnabled`: boolean, nullable — Allows tagging Omnium users with @ in comments and notifies them by email. Enabled unless explicitly set to false.
