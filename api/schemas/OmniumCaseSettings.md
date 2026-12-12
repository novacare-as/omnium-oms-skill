# OmniumCaseSettings

Settings for the Cases module.

**Fields:**

- `isEnabled`: boolean — Enables the Cases module for this tenant. When enabled, inbound emails can create cases and the Cases tab is shown on orders and customers.
- `supportEmailAddress`: string, nullable — The email address used for receiving and sending case-related emails.
- `supportEmailName`: string, nullable — The display name shown as sender when sending case-related emails.
- `defaultPriority`: string, nullable — The default priority assigned to new cases when no priority is specified.
- `statuses`: List<[`OmniumCaseStatus`](OmniumCaseStatus.md)>, nullable — The statuses that a case can have. Their `Level` sets the order of the case flow.
- `statusNew`: string, nullable — The initial status assigned to newly created cases. Falls back to the first status by level if not set.
- `statusInProgress`: string, nullable — The status a case moves to the first time an agent replies to the customer, so the case list separates untouched cases from ones someone has started working on. Only applied while the case still holds `StatusNew`, which leaves a status an agent picked by hand alone. No automatic transition happens when this is empty.
- `statusClosed`: string, nullable — The status that marks a case as closed. Sets the closed date and triggers reopen logic when new inbound emails arrive.
- `statusReopen`: string, nullable — The status a closed case transitions to when new activity (e.g. inbound email) is received. Defaults to Open if not set.
- `priorities`: List<[`OmniumCasePriority`](OmniumCasePriority.md)>, nullable — The priorities that a case can have.
- `tagSettings`: List<[`OmniumTagSettings`](OmniumTagSettings.md)>, nullable — The tags that users can set on a case.
- `useSameIdAndNumber`: boolean — When enabled, the case ID and case number will be the same value, generated from the Case ID number option
- `includeHistoryInCustomerEmails`: boolean — Appends the case's public note thread below every note emailed to the customer, so the customer can follow the dialogue the way an agent does in Omnium instead of receiving a series of disconnected one-line messages.
- `isCustomerReplyForwardingDisabled`: boolean — Stops the e-mail relay from sending a customer's reply to a case on to the mailbox of the agent who wrote the message the customer answered. The reply is still added to the case, which is where a team that shares its cases reads it. Replies to internal notes, and an agent's answer from their own mailbox to the customer, are relayed as before.
- `defaultToPublicNotes`: boolean — Preselects the public note tab when a case is opened, so replies reach the customer unless the agent deliberately switches to internal notes. Off by default, since the internal note is the safer starting point.
- `defaultPublicNoteDeliveryMethod`: string, nullable — How a new public note is delivered unless the agent changes it in the composer, one of `CommentNotificationDeliveryTypeConstants`. Empty saves the note as a comment only. A preselected e-mail keeps an agent from saving a reply that never reaches the customer.
- `defaultListStatus`: string, nullable — The status the case list filters on when it is opened, so it opens as a work queue. The agent can still pick "All". Ignored when it is not one of `Statuses`.
- `defaultListSortOrder`: string, nullable — The sort order the case list opens with, one of `CaseSortOrder`. Sorting on priority follows `Severity`, so the direction that puts the most urgent cases first depends on how the tenant numbers its priorities.
- `priorityRules`: List<[`OmniumCasePriorityRule`](OmniumCasePriorityRule.md)>, nullable — Sets the priority of a case created from an inbound e-mail from keywords in its subject or body. Evaluated in order and the first match wins; `DefaultPriority` applies when none match.
- `isRichTextEnabled`: boolean — Writes public notes in a rich-text editor (bold, italic, lists, links) and starts e-mail replies with the agent's `EmailSignature`.
