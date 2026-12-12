# Questionnaire: ask before building

**How to use it:**
- Ask in **one message**, in the person's language. The questions are written for people who
  have never programmed.
- Skip what the request already answers.
- ★ marks the default.
- Record the answers in `specs/000-foundation/spec.md`.

---

**1. What will people mostly draw?**
- a) ★ Quick sketches and diagrams (boxes and arrows, hand-drawn look)
- b) Workshops and brainstorming (sticky notes, voting, timers)
- c) Precise diagrams (clean look, alignment, many shapes)

→ The look (hand-drawn with rough.js vs clean) and which tools come first.

**2. Will several people draw on the same board at the same time?**
- a) ★ Yes
- b) No, one person per board

→ a: the `collab` server, presence (`decisions/002`).

**3. Do people need accounts?**
- a) ★ Yes, boards are saved in their account / team
- b) No, anyone with a link (like Excalidraw's free version)

→ b: boards stored with a secret link; optional end-to-end encryption (the key in the URL
fragment).

**4. Should it work on tablets with a pen?**
- a) ★ Yes
- b) Desktop only

**5. Will boards be embedded elsewhere** (in docs, a wiki, your own app)?
- a) Yes → an embeddable read-only viewer and/or an SDK
- b) ★ No

**6. Must boards work offline?**
- a) Yes → local-first storage and sync on reconnect
- b) ★ Only short disconnections need to be survived
