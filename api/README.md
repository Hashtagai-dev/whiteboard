# api/

**Read when:** adding or changing an endpoint, or real-time events.

- `endpoints.md`: the REST API, who may call each route, and the error codes the UI handles.
- `realtime.md`: the real-time channel and its events.

Conventions are in `guides/backend.md`:
- the `/api/v1` prefix;
- Problem Details errors with a stable `code`;
- cursor pagination;
- `Idempotency-Key` on creating `POST`s;
- an OpenAPI document generated from the code.
