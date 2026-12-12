# OmniumTokenResponse

The access token that the token endpoint returns.

**Fields:**

- `accessToken`: string, nullable — The access token (JWT). Send it in the Authorization header of API requests.
- `tokenType`: string, nullable — The type of the token. The value is "Bearer".
- `expiresIn`: integer (int32) — The number of seconds until the token expires.

**Used directly by endpoints in:**

- [Tokens](../endpoints/tokens.md)
