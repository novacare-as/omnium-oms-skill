# OmniumCommentTemplate

A text template that users can pick when they write a comment.

**Fields:**

- `templateName`: string, nullable — The name of the template in the template list of the comment editor.
- `subject`: string, nullable — The subject that the template sets on the comment, when the subject is empty or still the default.
- `content`: string, nullable — The text that the template inserts at the cursor in the comment.
- `context`: List<string>, nullable — The comment types that offer the template: `internal` or `customer` on orders and carts, and also `partner` on projects. Empty offers the template for all comment types.
