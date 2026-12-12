# OmniumProjectTask

Project task item

**Fields:**

- `text`: string, nullable — Description of task
- `comment`: string, nullable — Comment on performed task
- `completed`: string (date-time), nullable — Date and time task was completed
- `completedById`: string, nullable — ID of user performing task
- `completedByName`: string, nullable — Name of user performing task
- `isCompleted`: boolean — Is task completed?
- `id`: string, nullable — Unique identifier for the task
- `properties`: List<[`OmniumPropertyItem`](OmniumPropertyItem.md)>, nullable — Properties
- `created`: string (date-time), nullable — Created

**Used directly by endpoints in:**

- [Projects | Parts](../endpoints/projects/parts.md)
