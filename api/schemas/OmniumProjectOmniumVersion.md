# OmniumProjectOmniumVersion

A version of an object, with the object as it was in that version.

**Fields:**

- `created`: string (date-time) — When the version was created (UTC).
- `id`: string, nullable — The ID of the object.
- `type`: string, nullable — The type of the object.
- `createdBy`: string, nullable — The user who created the version.
- `versionId`: string, nullable — The ID of the version.
- `value`: [`OmniumProject`](OmniumProject.md)

**Used directly by endpoints in:**

- [Projects | Versions](../endpoints/projects/versions.md)
