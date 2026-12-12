# OmniumCommentSearchRequest

A request to search for comments.

**Fields:**

- `take`: integer (int32) — The number of comments to return in one page.
- `page`: integer (int32) — The page to return.
- `objectIds`: List<string>, nullable — Filter on the IDs of the objects that the comments are related to.
- `objectTypes`: List<string>, nullable — Filter on the types of the objects that the comments are related to, for example Project.
- `commentTypes`: List<string>, nullable — Filter on the comment types, for example ProjectCustomerComment, ProjectInternalComment or ProjectPartnerComment.
- `mentionedUserIds`: List<string>, nullable — Filter on comments mentioning any of these Omnium user ids (lowercased emails)

**Used directly by endpoints in:**

- [Comments](../endpoints/comments.md)
