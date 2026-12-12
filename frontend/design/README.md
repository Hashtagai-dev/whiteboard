# Design

The tokens and general rules are in `guides/frontend.md`. This product's specifics:

- **The canvas is the product:**
  - chrome stays small and floating (toolbar top centre, style panel left, zoom bottom left);
  - panels collapse on small screens;
  - nothing covers the canvas permanently.
- **Background:** a light dot grid (dark mode: a dark grid) that fades out at low zoom.
- **Shape palette:** 12 stroke colours + 12 fills with good contrast on both themes; the first
  row "ink" colours, the second pastel fills for sticky notes.
- **Selection:**
  - a 1 px accent outline (screen pixels, independent of zoom);
  - 8 px square handles with a white fill;
  - a rotation handle above.
- **Remote users:**
  - a colour per person (from a fixed list of 8), used for the cursor arrow with a name label
    and their selection outlines;
  - always the name too, never colour alone.
- **Hand-drawn style** (rough.js) for sketch boards, "clean" for precise diagrams (Q1);
  per-board setting.
- **Fonts:** a hand-written font + a clean sans + a monospace, preloaded.
- **Motion:** camera animations (zoom to fit) 200 ms ease-out; `prefers-reduced-motion` →
  instant.
