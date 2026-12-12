# Launch checklist

- [ ] 10,000 shapes: pan/zoom at 60 fps on a mid-range laptop (measured).
- [ ] Two browsers editing the same shapes for 5 minutes converge to identical scenes (automated fuzz test).
- [ ] Undo in one browser never reverts the other person's changes (tested).
- [ ] Reload after a crash loses at most 2 seconds of work (local persistence + server).
- [ ] Export SVG/PNG matches the canvas (visual test).
- [ ] Keyboard-only: create, select, move and delete shapes; the screen-reader outline lists shapes.
- [ ] Every screen has loading, empty, error and content states. Keyboard and contrast are
      checked.
- [ ] Backups with a tested restore. Error tracking, uptime checks and alerts on failed jobs.
- [ ] `guides/security.md` release checklist is done.
