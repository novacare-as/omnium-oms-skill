# OmniumCasePriorityRule

Sets the priority of a case created from an inbound e-mail when `Value` occurs in the text
selected by `Field`. The match ignores case.

**Fields:**

- `field`: string, nullable — The text the rule looks in, one of `CasePriorityRuleField`. Empty means the subject.
- `value`: string, nullable — The keyword that the rule looks for in the text.
- `priority`: string, nullable — The name of one of the tenant's case priorities.
