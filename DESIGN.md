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

## Entry gate and sound

- Before the page, a full-screen paper gate asks for entry (Enter key or a real
  button): the cinematic is one slow settle, staggered rises, a blinking prompt
  cursor, and film grain. Transform and opacity only; it exits by sliding up.
- Sound is the visitor's explicit choice on the gate ("with sound" / "without
  sound"), never autoplay. The lofi loop is synthesized live with WebAudio
  (pads + vinyl hiss through a lowpass), so there are no audio files, no
  network requests, and no licensing surface. A header toggle mutes it anytime.
- Under `prefers-reduced-motion` every gate animation collapses to near-instant.

## Languages

- English, Indonesian, and Japanese from one dictionary (`lib/i18n.ts`);
  choice persists in localStorage and sets `<html lang>`.
- Japanese text falls back to the system CJK font stack instead of shipping a
  heavy Japanese webfont for a handful of strings.

## Motion and transitions

- Theme changes cross-fade over 350ms (token colors ease instead of snapping);
  the same global rule collapses under `prefers-reduced-motion`.
- The header is one centered glass pill (the single glass surface in the
  system, purpose: legibility over scrolling diagrams). Language, volume,
  and theme popovers pop in and out over 200ms, close on outside click or
  Escape, and return focus to their toggle on selection.
- Language changes run fade-out (190ms), swap, then fade-in (200ms) with the
  switcher disabled meanwhile; language, volume, and theme persist.
- Language switches fade and rise the main content once (450ms), header stays
  put so the switcher keep focus. The gate content fades the same way.
- Sound fades with 800ms ramps on mute/unmute and 350ms steps on the header
  volume +/- controls (0.1 steps, 0 to 1, persisted in the audio engine).
- The projects diagram is scroll-driven: scrolling through the section steps
  through browser, server render, static delivery, and paint, with pastel
  tiles and ink hairlines. Steps are also real buttons.
- The header is sticky with a solid paper background and a 3px accent scroll
  progress rule on the very top edge. No glass blur anywhere.

## Rules for future work

- Every interactive element is a real `<button>` or `<a href>` with a visible
  `:focus-visible` ring, `cursor: pointer`, and a target of at least 44px.
- New content must be real or visibly labeled placeholder. No invented projects,
  metrics, testimonials, or contact details.
- Both themes must pass WCAG AA contrast for text (4.5:1 normal, 3:1 large).
- Motion stops under `prefers-reduced-motion`, including JS-driven animation.
- One accent gesture per screen. No gradients, glassmorphism, glow, or blobs.
