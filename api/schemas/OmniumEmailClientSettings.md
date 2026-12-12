# OmniumEmailClientSettings

The settings of an email provider.

**Fields:**

- `type`: string, nullable — The service that Omnium sends emails through. Empty means that Omnium sends no emails.
- `keyName`: string, nullable — The name of the configuration entry that holds the SendGrid API key, or the API key itself.
- `host`: string, nullable — For SMTP, the mail server. For SendGrid, the API address. Empty means https://api.sendgrid.com.
- `port`: integer (int32) — The port of the SMTP server.
- `userName`: string, nullable — The user name for the SMTP server. Empty means that Omnium sends no credentials.
- `password`: string, nullable — The password for the SMTP server.
- `emailTemplateContainer`: string, nullable — The storage folder for email templates and fonts.
- `emailTemplateContentFile`: string, nullable — The template file that Omnium uses when the market and the default templates have no default email template.
- `standardEmailAddress`: string, nullable — The sender address of emails when the market has no sender address. The default email address of the tenant comes first when it is set.
- `inBoundEmailAddress`: string, nullable — The reply-to address of comment emails. The reply of the customer then comes back as a comment on the order, cart or case. A market or a market group can have its own address.
- `graphTenantId`: string, nullable — Directory (tenant) ID or verified domain of the customer's Microsoft Entra ID, used when Type is "graph".
- `graphClientId`: string, nullable — Application (client) ID of the customer's Entra app registration that holds the Mail.Send permission.
- `graphClientSecret`: string, nullable — The client secret of the Entra app registration. A secret: "•••" when it has a value.
- `graphSenderMailbox`: string, nullable — The Exchange Online mailbox every mail is sent from. The app must be allowed to send as it.
- `graphSaveToSentItems`: boolean, nullable — Keeps a copy of each sent mail in the sender mailbox's Sent Items. Off when not set.
- `inBoundEmailDomains`: List<string>, nullable — List of email domains that should be routed to this tenant (e.g., "omnium.no", "acme.com") Used for inbound email processing when no existing reference ID is found
- `isProductIdDisplayedInsteadOfSku`: boolean, nullable — When true, order lines in emails show the product ID below the name instead of the SKU.
- `inBoundEmailFromName`: string, nullable — The sender name when Omnium forwards an email reply to the customer. A name on the market comes first, then a name on the market group, and else the name of the tenant. The value on the tenant itself is not in use.
- `languageCode`: string, nullable — The language of the line "Please type your reply above this line" in comment emails, for example nb or en. Empty means en.
