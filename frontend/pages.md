# Screens

Every screen lists its components (`guides/components.md`) and its states. The editor is in
`canvas.md`.

| Route | Components | Loading | Empty | Error |
|---|---|---|---|---|
| `/` | `FolderTree`, `BoardGrid` → `BoardCard` (thumbnail, title, updated, avatars), `NewBoardButton` (blank / from template), `SearchBox` | Skeleton cards with thumbnail placeholders | `EmptyState` "Create your first board" + templates | Region error |
| `/b/:id` | `BoardPage` (`canvas.md`) | Toolbar and the canvas grid render at once; `ConnectionBadge` "Connecting…"; shapes appear when the snapshot arrives; images fade in | Empty board hint: "Pick a tool or double-click to add text" (fades on the first shape) | `ConnectionBadge` offline ("Changes saved locally, reconnecting…"); full-page for 403/404 |
| `/s/:token` | Same editor in view or edit mode; `ViewOnlyBanner` ("Ask the owner for edit access") | Same | — | Expired/revoked link page |
| Share dialog | `ShareDialog` → `MemberList` (roles), `InviteInput`, `LinkSettings` (off / view / edit, expiry), `CopyLinkButton` | — | — | Inline |
| Export dialog | `ExportDialog`: format, scale (1×/2×/3×), background on/off, selection or frame, `ExportPreview` | Preview renders | — | Inline |
