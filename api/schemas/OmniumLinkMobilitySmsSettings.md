# OmniumLinkMobilitySmsSettings

LINK Mobility "Common" platform settings. The send credentials live on the parent `SmsClientSettings`;
everything here is either account identity that Support hands out, or two-way configuration that
Omnium provisions through LINK's Gate and Keyword APIs.

**Fields:**

- `platformId`: string, nullable — Platform id from the account letter, normally "SMS".
- `platformPartnerId`: string, nullable — Platform partner id from the account letter.
- `useBasicAuthentication`: boolean — Use HTTP Basic instead of the preferred OAuth 2.0 client credentials flow.
- `failoverUrl`: string, nullable — Secondary send URL, tried once when the primary is unreachable. Optional.
- `provisioningUrl`: string, nullable — Base URL of the Gate and Keyword APIs, e.g. https://n-eu.linkmobility.io/gate. Only needed for two-way.
- `isInboundEnabled`: boolean — Enables receiving replies. Outbound messages then leave from `ReplyNumber` so the handset has something to reply to, and an inbound reference is written for every SMS comment.
- `routingMode`: string, nullable — How LINK Mobility gets replies to us: see `LinkMobilityRoutingModes`. Defaults to Keyword.
- `replyNumber`: string, nullable — The number replies are sent to, and the source outbound messages leave from. A shortcode, a long number in MSISDN format, or - with subnumber routing - a number out of the assigned range. With `LastReplyNumber` set it is the first number of the range, and messages that belong to no conversation leave from it.
- `lastReplyNumber`: string, nullable — Last number of the subnumber range LINK Mobility assigned, with `ReplyNumber` as the first. Every conversation - an order, a return, a case - then leaves from a number of its own out of the rest of the range, because the pair of the customer's number and ours is all a reply carries to tell conversations apart. Only used with subnumber routing. Empty sends everything from the reply number.
- `keyword`: string, nullable — Keyword routing replies to us. Not used when `KeywordType` is DEFAULT.
- `keywordType`: string, nullable — DEFAULT, EQUALS, STARTS_WITH or FIRST_WORD. See `LinkMobilityKeywordTypes`.
- `callbackUsername`: string, nullable — Basic auth credentials LINK presents when calling our MO endpoint.
- `callbackPassword`: string, nullable — The password of the Basic auth credentials that LINK presents when calling our MO endpoint.
- `replyWindowDays`: integer (int32), nullable — How long an inbound reference stays answerable. A reply arriving later than this is treated as a new conversation and routed by phone number instead. Defaults to 30 days.
- `moGateId`: string, nullable — Id of the gate receiving MO messages. Written by provisioning.
- `keywordId`: string, nullable — Id of the registered keyword. Written by provisioning.
- `dlrGateId`: string, nullable — Id of the gate receiving delivery reports. Reserved for delivery report support.
