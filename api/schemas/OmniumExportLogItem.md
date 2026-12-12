# OmniumExportLogItem

A single log entry produced during an export operation.

**Fields:**

- `status`: string, nullable — The status message of the step.
- `errorReason`: string, nullable — The reason for the error, when the step failed.
- `type`: string, nullable — The type of the step or the connector that made the entry.
- `translateKey`: string, nullable — The translation key of the entry.
- `isSuccess`: boolean — When true, the step was successful.
- `errorLogged`: boolean — When true, the error is already logged on the exported object.
- `created`: boolean — When true, the export created the object in the external system.
- `timestamp`: string (date-time), nullable — When the entry was made (UTC).
