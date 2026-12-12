# OmniumCaseStatus

A status that a case can have.

**Fields:**

- `name`: string, nullable — The name of the status, stored on the case. The case pages use it as the translation key for the status text.
- `level`: integer (int32) — The position of the status in the case flow: the next status is the one with the next higher level, and only levels above 0 show in the status chain. A case is marked as resolved when it gets one of the two highest levels, unless that status is `StatusInProgress`.
- `color`: string, nullable — The colour of the status badge in the case list and case view, one of a fixed palette (Blue, Orange, Purple, Green, Red, Yellow, Teal, Grey) so every colour stays readable in light and dark mode. Empty keeps the default badge colour.
