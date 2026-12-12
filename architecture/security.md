# Security model

The baseline is in `guides/security.md`.

## Access

| Capability | Owner | Editor | Viewer | Link (view) | Link (edit) |
|---|---|---|---|---|---|
| See the board | ✓ | ✓ | ✓ | ✓ | ✓ |
| Edit shapes | ✓ | ✓ | — | — | ✓ |
| Comment | ✓ | ✓ | ✓ | — | ✓ |
| Share, change link settings, delete | ✓ | — | — | — | — |

- The **collab server checks the permission on join** (a short-lived room token from the API)
  and rejects updates from viewers.
- **Validate every incoming shape on the server:**
  - a known type;
  - the size limits (points ≤ 10,000, text ≤ 50,000 chars);
  - numbers finite;
  - `fileId`s owned by the board.
  Reject the rest.
- **Rate limits per connection:** updates per second, presence per second, the room size
  (e.g. 50 editors).
- **Images:**
  - uploaded via signed URLs;
  - type sniffed;
  - re-encoded;
  - EXIF stripped;
  - served from a separate domain.
- **Text and links in shapes** are rendered as text, never HTML; links open with
  `rel="noopener noreferrer"` after a confirmation for external domains.
- **Link-only boards** (Q3 = b): optional end-to-end encryption, with the key in the URL
  fragment (never sent to the server); the server stores ciphertext only.
