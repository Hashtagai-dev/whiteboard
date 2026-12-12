# apps/worker

The background job process (pg-boss by default). Same modules as the API, separate entrypoint.

**Jobs** (`src/jobs/`):
- `boards.snapshot (compact the scene, purge old tombstones)`
- `boards.thumbnail`
- `export.render (PDF / large PNG)`
- `files.cleanup (unused images)`

**Rules** (`guides/async-work.md`):
- Jobs are idempotent and receive ids, not whole objects.
- Retries with backoff, then a dead-letter state.
- No personal data in payloads or logs.
