# Design direction

A portfolio for a software engineer, in a pixel aesthetic with a Ghibli touch:
warm cream paper and forest greens, crisp ink outlines, hard pixel shadows,
soft dot-matrix display type, and a pastoral pixel landscape on the entry
gate. Schematic diagram panels from the earlier direction survive as the
project showcase.

Reading this as: a personal portfolio site for recruiters and collaborators, in a
pixel pastoral style, dial ENERGY 2 / RHYTHM 2 / MOTION 2.

## Dials

- ENERGY 2: the H1 and the yellow accent speak first; everything else stays quiet.
- RHYTHM 2: sections share the eyebrow/title/description pattern, broken by the
  project diagram panels and the contact panel.
- MOTION 1: hover lift and a small tap press only. No parallax, no scroll-jacking.

## Decisions and their reasons (R-31)

- Black-blue `#0b1220` background in dark and warm cream `#f7f2e2` in light:
  night-over-paper, so the boot gate (always black-blue) and the dark site
  share one frame while light stays a bright sheet.
- Navy `#16233f` ink, surfaces, and diagram chrome: the workhorse blue family,
  with white and blue-grey (`#9fb0c3`, `#55637a`) carrying secondary text.
- Old yellow `#c99a2e` / `#e3b959` is the single accent: primary actions,
  progress, and selection, kept close to cream so it reads aged, not neon.
- Hard offset shadows (`shadow-brutal-sm` on rest, `shadow-brutal` on hover):
  the lift-and-shadow shift is the press language of the whole site, an identity
  motif, never decoration stacked on top of other effects.
- DotGothic16 for display: a soft pixel face, not fully pixelated, carrying
  Latin headings and boot text; Japanese glyphs fall back to the system CJK
  font (next/font only exposes the latin subset for this family).
- Zen Maru Gothic for body: rounded and warm, readable at text sizes without
  turning paragraphs into pixel art.
- JetBrains Mono for labels, eyebrows, and annotations: margin notes on a
  drawing. Uppercase tracked mono eyebrows stay because they are that annotation
  motif, not headings (purpose recorded here per R-06).
- Hairline-bordered project panels with pastel status tiles: projects are shown
  as small schematics (index, stack, status), not stock cards.
- 4px radius at most: paper is square; rounding is reserved for nothing pill-shaped.

## Entry gate and sound

- Before the page, a pixel boot gate runs the load sequence: INITIALIZATION,
  then NOW LOADING with segmented progress blocks, while the status label
  cycles "loading status", the Japanese equivalent, and Indonesian in an
  animated gradient. At 100% it settles on "loading status" over READY, a
  glass START button (enters with music), and a borderless
  start-without-music text button below it. Film grain and a stepped pixel
  landscape (old-yellow sun, drifting clouds, layered navy hills) finish
  the frame. Exit is a pixel glitch (stepped jitter plus blur-out while
  sliding up); decorative gate text is pointer-inert and unselectable. The
  status label retypes itself character by character every
  five seconds between English and Japanese, including at READY. The gate
  frame itself is always pure black, independent of the site theme chosen
  after entry.
- Sound is the visitor's explicit choice on the gate ("with sound" / "without
  sound"), never autoplay. The lofi loop is synthesized live with WebAudio
  (pads + vinyl hiss through a lowpass), so there are no audio files, no
  network requests, and no licensing surface. A header toggle mutes it anytime.
- Under `prefers-reduced-motion` every gate animation collapses to near-instant.

## Languages

- English, Indonesian, and Japanese from one dictionary (`lib/i18n.ts`);
  every visit starts in English, a switch applies for the session, and it
  sets `<html lang>`.
- Japanese text falls back to the system CJK font stack instead of shipping a
  heavy Japanese webfont for a handful of strings.

## Motion and transitions

- Theme changes cross-fade over 350ms (token colors ease instead of snapping);
  the same global rule collapses under `prefers-reduced-motion`.
- The header is one centered glass pill (the only glass surface in the running page, purpose: legibility over
  scrolling diagrams; the gate START button is glass only until entry). Language, volume,
  and theme popovers pop in and out over 200ms, close on outside click or
  Escape, and return focus to their toggle on selection.
- Language changes run fade-out (190ms), swap, then fade-in (200ms) with the
  switcher disabled meanwhile; volume and theme persist in localStorage,
  language resets to English on each new visit.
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
