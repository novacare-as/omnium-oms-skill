# OmniumInvites

Texts and expiry for user invitations.

**Fields:**

- `inviteSubject`: string, nullable — The subject that Omnium fills in when a user writes an invitation. The user can change it before sending.
- `inviteMessage`: string, nullable — The message that Omnium fills in when a user writes an invitation. The user can change it before sending.
- `inviteExpirationDays`: integer (int32) — The number of days that a user can accept an invitation after it is sent.
- `multiUserTimeoutSeconds`: integer (int32) — On a shared login with employees, the selected employee is cleared when the mouse has not moved for this many seconds, and the next person picks themselves again. Empty or 0 means 30.
- `isMultiEmployeeUserDisabledInOms`: boolean — When true, Omnium (the web UI) does not ask a multi-employee user for an employee PIN, and the user works as the shared login. The in-store app still asks for the PIN.
