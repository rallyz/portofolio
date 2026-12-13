# Design direction

A portfolio for a software engineer, in a warm-paper schematic style: cream paper,
ink borders, hard offset shadows, and monospace annotations like an engineering
drawing, softened toward the animated-diagram language of interactive system-design
courses (warm paper + hairline panels + pastel component tiles).

Reading this as: a personal portfolio site for recruiters and collaborators, in a
warm-paper schematic style, dial ENERGY 2 / RHYTHM 2 / MOTION 1.

## Dials

- ENERGY 2: the H1 and the yellow accent speak first; everything else stays quiet.
- RHYTHM 2: sections share the eyebrow/title/description pattern, broken by the
  project diagram panels and the contact panel.
- MOTION 1: hover lift and a small tap press only. No parallax, no scroll-jacking.

## Decisions and their reasons (R-31)

- Paper `#f4f0e8` background: warm like a printed sheet; the content is documents
  and diagrams, not a dark dashboard.
- Ink `#171717` borders and text: one ink for every line, like pen on paper.
- Yellow `#e9d84c` is the single accent: reserved for primary actions and the
  selection highlight, so it always means "the important thing here".
- Hard offset shadows (`shadow-brutal-sm` on rest, `shadow-brutal` on hover):
  the lift-and-shadow shift is the press language of the whole site, an identity
  motif, never decoration stacked on top of other effects.
- Space Grotesk for display: squared, technical letterforms that set the H1 in
  shouting capitals without needing extra decoration.
- JetBrains Mono for labels, eyebrows, and annotations: margins notes on a
  drawing. Uppercase tracked mono eyebrows stay because they are that annotation
  motif, not headings (purpose recorded here per R-06).
- Body text in the system sans stack: zero webfont cost for paragraphs, and the
  generic Inter look is avoided (it is the most-used font on curated sites).
- Hairline-bordered project panels with pastel status tiles: projects are shown
  as small schematics (index, stack, status), not stock cards.
- 4px radius at most: paper is square; rounding is reserved for nothing pill-shaped.

## Rules for future work

- Every interactive element is a real `<button>` or `<a href>` with a visible
  `:focus-visible` ring, `cursor: pointer`, and a target of at least 44px.
- New content must be real or visibly labeled placeholder. No invented projects,
  metrics, testimonials, or contact details.
- Both themes must pass WCAG AA contrast for text (4.5:1 normal, 3:1 large).
- Motion stops under `prefers-reduced-motion`, including JS-driven animation.
- One accent gesture per screen. No gradients, glassmorphism, glow, or blobs.
