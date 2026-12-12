# Health

Source: https://api.omnium.no/documentation

> Check health of Omnium API. Will return 200 when Omnium services are healthy ❤

Generated from the Omnium OpenAPI spec by `scripts/sync-api.ts` — do not edit by hand.
Common conventions and standard error responses (429, 500) are in `api/_INDEX.md`.

---

## `GET /api/Health`

**Omnium health check**

Operation ID: `HealthHealth`

**Required role:** one of `ApiOwner`, `Admin`.

**Responses:**

- 200: Success
